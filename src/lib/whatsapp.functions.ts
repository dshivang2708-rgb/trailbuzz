import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { assertAdmin } from "./admin-auth.server";

// Untyped client: the new tables are not in the generated types yet.
async function db(): Promise<any> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}
const check = <T extends { error: { message: string } | null }>(r: T) => {
  if (r.error) throw new Error(r.error.message);
  return r;
};

export const whatsappLink = createServerFn({ method: "GET" }).handler(async () => {
  const { data } = await (await db()).from("whatsapp_settings").select("invite_link").maybeSingle();
  return (data?.invite_link ?? "") as string;
});

export const whatsappClick = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ postId: z.string().uuid().nullable() }).parse(d))
  .handler(async ({ data }) => {
    await (await db()).from("whatsapp_clicks").insert({ post_id: data.postId });
    return { ok: true };
  });

const token = z.string();

export const whatsappData = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ token }).parse(d))
  .handler(async ({ data }) => {
    assertAdmin(data.token);
    const sb = await db();
    const clicks = async (postId: string | null) => {
      const q = sb.from("whatsapp_clicks").select("id", { count: "exact", head: true });
      const r = check(await (postId ? q.eq("post_id", postId) : q.is("post_id", null)));
      return ((r as any).count ?? 0) as number;
    };
    const settings = check(await sb.from("whatsapp_settings").select("invite_link").maybeSingle()) as any;
    const posts = check(
      await sb.from("whatsapp_posts").select("id, message, shared_at, created_at")
        .order("created_at", { ascending: false }).limit(30),
    ) as any;
    const packages = check(
      await sb.from("packages")
        .select("slug, title, price_per_person, duration_days, duration_nights").order("title"),
    ) as any;
    return {
      link: (settings.data?.invite_link ?? "") as string,
      joinClicks: await clicks(null),
      posts: await Promise.all(
        (posts.data as any[]).map(async (p) => ({ ...p, clicks: await clicks(p.id) })),
      ),
      packages: packages.data as any[],
    };
  });

export const whatsappSaveLink = createServerFn({ method: "POST" })
  .validator((d: unknown) =>
    z.object({
      token,
      link: z.string().trim().max(200)
        .regex(/^(|https:\/\/(chat\.whatsapp\.com|whatsapp\.com\/channel)\/[\w/-]+(\?[\w=&.-]*)?)$/,
          "Paste a chat.whatsapp.com invite link"),
    }).parse(d),
  )
  .handler(async ({ data }) => {
    assertAdmin(data.token);
    check(await (await db()).from("whatsapp_settings").upsert({ id: true, invite_link: data.link }));
    return { ok: true };
  });

export const whatsappSavePost = createServerFn({ method: "POST" })
  .validator((d: unknown) =>
    z.object({ token, id: z.string().uuid(), message: z.string().trim().min(1).max(4000), shared: z.boolean() }).parse(d),
  )
  .handler(async ({ data }) => {
    assertAdmin(data.token);
    check(await (await db()).from("whatsapp_posts").upsert({
      id: data.id,
      message: data.message,
      ...(data.shared ? { shared_at: new Date().toISOString() } : {}),
    }));
    return { ok: true };
  });

export const whatsappDeletePost = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ token, id: z.string().uuid() }).parse(d))
  .handler(async ({ data }) => {
    assertAdmin(data.token);
    check(await (await db()).from("whatsapp_posts").delete().eq("id", data.id));
    return { ok: true };
  });
