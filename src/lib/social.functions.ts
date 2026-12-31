import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { assertAdmin } from "./admin-auth.server";

// Untyped client: the new table is not in the generated types yet.
async function db(): Promise<any> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}
const version = () => process.env.META_GRAPH_VERSION || "v26.0";

// Tokens go in the header so they never appear in URLs or logs.
async function meta(host: string, path: string, token: string, body?: unknown): Promise<any> {
  const res = await fetch(`https://${host}/${version()}${path}`, {
    method: body ? "POST" : "GET",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(15000),
  });
  const json: any = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json?.error?.message || `Meta returned ${res.status}`);
  return json;
}
const instagram = (path: string, body?: unknown) => {
  const t = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!t) throw new Error("Set INSTAGRAM_ACCESS_TOKEN first.");
  return meta("graph.instagram.com", path, t, body);
};
const whatsapp = (path: string, body?: unknown) => {
  const t = process.env.WHATSAPP_ACCESS_TOKEN;
  if (!t || !process.env.WHATSAPP_PHONE_NUMBER_ID) throw new Error("WhatsApp keys are not set.");
  return meta("graph.facebook.com", `/${process.env.WHATSAPP_PHONE_NUMBER_ID}${path}`, t, body);
};

const token = z.string();
const metaId = z.string().regex(/^\d+$/);
const phone = z.string().regex(/^\d{10,15}$/, "Use the number with country code, digits only");

export const instagramData = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ token }).parse(d))
  .handler(async ({ data }) => {
    assertAdmin(data.token);
    if (!process.env.INSTAGRAM_ACCESS_TOKEN) return { connected: false as const };
    const [account, media] = await Promise.all([
      instagram("/me?fields=user_id,username,followers_count,media_count,profile_picture_url"),
      instagram("/me/media?fields=id,caption,media_url,thumbnail_url,media_type,permalink,timestamp,like_count,comments_count&limit=12"),
    ]);
    return { connected: true as const, account, media: media.data as any[] };
  });

export const instagramPublish = createServerFn({ method: "POST" })
  .validator((d: unknown) =>
    z.object({
      token,
      imageUrl: z.string().url().startsWith("https://"),
      caption: z.string().max(2200),
    }).parse(d),
  )
  .handler(async ({ data }) => {
    assertAdmin(data.token);
    const container = await instagram("/me/media", { image_url: data.imageUrl, caption: data.caption });
    // Instagram needs a moment to fetch the image before it can be published.
    for (let i = 0; i < 10; i++) {
      const { status_code } = await instagram(`/${container.id}?fields=status_code`);
      if (status_code === "FINISHED") {
        await instagram("/me/media_publish", { creation_id: container.id });
        return { ok: true };
      }
      if (status_code === "ERROR" || status_code === "EXPIRED") break;
      await new Promise((r) => setTimeout(r, 1500));
    }
    throw new Error("Instagram could not process this image. Use a public JPEG link.");
  });

export const instagramComments = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ token, mediaId: metaId }).parse(d))
  .handler(async ({ data }) => {
    assertAdmin(data.token);
    const r = await instagram(`/${data.mediaId}/comments?fields=id,text,username,timestamp&limit=50`);
    return r.data as any[];
  });

export const instagramReply = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ token, commentId: metaId, message: z.string().trim().min(1).max(1000) }).parse(d))
  .handler(async ({ data }) => {
    assertAdmin(data.token);
    await instagram(`/${data.commentId}/replies`, { message: data.message });
    return { ok: true };
  });

export const whatsappAccount = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ token }).parse(d))
  .handler(async ({ data }) => {
    assertAdmin(data.token);
    const { data: messages, error } = await (await db()).from("wa_messages")
      .select("*").order("created_at", { ascending: false }).limit(200);
    if (error) throw new Error(error.message);
    const connected = Boolean(process.env.WHATSAPP_ACCESS_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID);
    return {
      connected,
      account: connected ? await whatsapp("?fields=display_phone_number,verified_name,quality_rating") : null,
      messages: messages as any[],
    };
  });

export const whatsappSend = createServerFn({ method: "POST" })
  .validator((d: unknown) =>
    z.object({
      token,
      to: phone,
      text: z.string().trim().max(4000),
      template: z.string().trim().regex(/^[a-z0-9_]*$/, "Template names use a-z, 0-9 and _"),
      language: z.string().regex(/^[a-z]{2}(_[A-Z]{2})?$/),
    }).refine((v) => v.text || v.template, "Write a message or a template name").parse(d),
  )
  .handler(async ({ data }) => {
    assertAdmin(data.token);
    const content = data.template
      ? { type: "template", template: { name: data.template, language: { code: data.language } } }
      : { type: "text", text: { body: data.text } };
    const r = await whatsapp("/messages", { messaging_product: "whatsapp", to: data.to, ...content });
    const { error } = await (await db()).from("wa_messages").insert({
      wa_id: r.messages[0].id,
      phone: data.to,
      direction: "out",
      body: data.template ? `Template: ${data.template}` : data.text,
      status: "accepted",
    });
    if (error) console.error("Could not save WhatsApp message", error.message);
    return { ok: true };
  });
