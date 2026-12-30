import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { assertAdmin } from "./admin-auth.server";

// Untyped client: the new tables are not in the generated types yet.
async function db(): Promise<any> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}
const unwrap = (r: { data: any; error: { message: string } | null }) => {
  if (r.error) throw new Error(r.error.message);
  return r.data;
};
const showSection = async (sb: any) =>
  Boolean(unwrap(await sb.from("group_settings").select("show_section").maybeSingle())?.show_section);
const todayIndia = () => new Date(Date.now() + 5.5 * 36e5).toISOString().slice(0, 10);

export const publicGroupJourneys = createServerFn({ method: "GET" }).handler(async () => {
  const sb = await db();
  if (!(await showSection(sb))) return [];
  return unwrap(
    await sb.from("group_journeys").select("*").eq("published", true)
      .gte("start_date", todayIndia()).order("start_date").limit(12),
  ) as any[];
});

export const publicGroupJourney = createServerFn({ method: "GET" })
  .validator((d: unknown) => z.object({ id: z.string() }).parse(d))
  .handler(async ({ data }) => {
    if (!z.string().uuid().safeParse(data.id).success) return null;
    const sb = await db();
    if (!(await showSection(sb))) return null;
    return unwrap(
      await sb.from("group_journeys").select("*").eq("id", data.id).eq("published", true)
        .gte("start_date", todayIndia()).maybeSingle(),
    ) as any;
  });

const token = z.string();
const text = (max: number) => z.string().trim().max(max);
const journey = z
  .object({
    id: z.string().uuid().optional(),
    title: text(120).min(1),
    destination: text(120).min(1),
    departure_city: text(80).min(1),
    pickup_point: text(200),
    start_date: z.string().date(),
    end_date: z.string().date(),
    vehicle: z.enum(["Tempo Traveller", "Bus"]),
    total_seats: z.number().int().min(1).max(100),
    booked_seats: z.number().int().min(0),
    price: z.number().int().min(0),
    stops: text(2000),
    description: text(2000),
    itinerary: z.array(z.object({ day: z.number().int().min(1), title: text(160).min(1), description: text(2000) })).max(40),
    inclusions: text(2000),
    exclusions: text(2000),
    notes: text(2000),
    image_url: text(500).regex(/^(|https:\/\/.+)$/, "Image link must start with https://"),
    published: z.boolean(),
  })
  .refine((j) => j.end_date >= j.start_date, "End date is before the start date")
  .refine((j) => j.booked_seats <= j.total_seats, "Booked seats are more than total seats");

export const adminGroupData = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ token }).parse(d))
  .handler(async ({ data }) => {
    assertAdmin(data.token);
    const sb = await db();
    return {
      show: await showSection(sb),
      journeys: unwrap(await sb.from("group_journeys").select("*").order("start_date", { ascending: false })) as any[],
    };
  });

export const adminGroupToggle = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ token, show: z.boolean() }).parse(d))
  .handler(async ({ data }) => {
    assertAdmin(data.token);
    unwrap(await (await db()).from("group_settings").upsert({ id: true, show_section: data.show }));
    return { ok: true };
  });

export const adminGroupSave = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ token, journey }).parse(d))
  .handler(async ({ data }) => {
    assertAdmin(data.token);
    unwrap(await (await db()).from("group_journeys").upsert(data.journey));
    return { ok: true };
  });

export const adminGroupDelete = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ token, id: z.string().uuid() }).parse(d))
  .handler(async ({ data }) => {
    assertAdmin(data.token);
    unwrap(await (await db()).from("group_journeys").delete().eq("id", data.id));
    return { ok: true };
  });
