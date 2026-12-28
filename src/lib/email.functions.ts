import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { assertAdmin } from "./admin-auth.server";

// Untyped client: the new tables are not in the generated types yet.
async function db(): Promise<any> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

async function allRows(query: () => any) {
  const out: any[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await query().range(from, from + 999);
    if (error) throw new Error(error.message);
    out.push(...data);
    if (data.length < 1000) return out;
  }
}

const token = z.string();
const contact = z.object({
  email: z.string().trim().toLowerCase().email().max(200),
  name: z.string().trim().max(120).optional(),
  tag: z.string().trim().max(60).optional(),
});

export const emailData = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ token }).parse(d))
  .handler(async ({ data }) => {
    assertAdmin(data.token);
    const sb = await db();
    const contacts = await allRows(() =>
      sb.from("email_contacts").select("id, email, name, tag, subscribed")
        .order("created_at", { ascending: false }).order("id"),
    );
    const { data: campaigns, error } = await sb.from("email_campaigns")
      .select("id, subject, total, sent, failed, error, created_at")
      .order("created_at", { ascending: false }).limit(20);
    if (error) throw new Error(error.message);
    return {
      contacts,
      campaigns: campaigns as any[],
      configured: Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM),
    };
  });

// Existing addresses are left untouched, so an unsubscribe is never undone.
async function insertContacts(rows: z.infer<typeof contact>[]) {
  const sb = await db();
  const unique = [...new Map(rows.map((r) => [r.email, r])).values()];
  let added = 0;
  for (let i = 0; i < unique.length; i += 500) {
    const { data, error } = await sb.from("email_contacts")
      .upsert(unique.slice(i, i + 500), { onConflict: "email", ignoreDuplicates: true })
      .select("id");
    if (error) throw new Error(error.message);
    added += data.length;
  }
  return { added };
}

export const emailAddContacts = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ token, contacts: z.array(contact).min(1).max(5000) }).parse(d))
  .handler(async ({ data }) => {
    assertAdmin(data.token);
    return insertContacts(data.contacts);
  });

export const emailImportEnquiries = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ token }).parse(d))
  .handler(async ({ data }) => {
    assertAdmin(data.token);
    const sb = await db();
    const rows = await allRows(() => sb.from("enquiries").select("email, name").order("id"));
    const valid = rows.flatMap((r) => {
      const c = contact.safeParse({ email: r.email, name: r.name?.slice(0, 120), tag: "enquiry" });
      return c.success ? [c.data] : [];
    });
    return insertContacts(valid);
  });

export const emailDeleteContact = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ token, id: z.string().uuid() }).parse(d))
  .handler(async ({ data }) => {
    assertAdmin(data.token);
    const { error } = await (await db()).from("email_contacts").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function message(c: { email: string; name: string | null; unsubscribe_token: string }, subject: string, body: string) {
  const site = (process.env.SITE_URL || "https://www.trailbuzz.in").replace(/\/$/, "");
  const link = `${site}/unsubscribe?token=${c.unsubscribe_token}`;
  const fill = (s: string) => s.replace(/\{\{\s*name\s*\}\}/gi, () => c.name || "traveller");
  return {
    from: process.env.EMAIL_FROM,
    to: [c.email],
    subject: fill(subject),
    text: `${fill(body)}\n\nUnsubscribe: ${link}`,
    // One small logo and plain text: heavy layouts look more like promotions.
    html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#222"><div style="white-space:pre-wrap">${escape(fill(body))}</div><p style="margin:24px 0 0"><img src="${site}/logo.png" width="56" height="56" alt="TrailBuzz" style="display:block;border:0"></p><p style="font-size:12px;color:#777;margin-top:16px"><a href="${link}" style="color:#777">Unsubscribe</a></p></div>`,
    ...(process.env.EMAIL_REPLY_TO ? { reply_to: process.env.EMAIL_REPLY_TO } : {}),
    headers: { "List-Unsubscribe": `<${link}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
  };
}

async function resend(path: string, payload: unknown, key?: string) {
  const res = await fetch(`https://api.resend.com${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
      ...(key ? { "Idempotency-Key": key } : {}),
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

const draft = { token, subject: z.string().trim().min(1).max(200), body: z.string().trim().min(1).max(20000) };

function assertConfigured() {
  if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM)
    throw new Error("Set RESEND_API_KEY and EMAIL_FROM first.");
}

export const emailSendTest = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ ...draft, to: z.string().email() }).parse(d))
  .handler(async ({ data }) => {
    assertAdmin(data.token);
    assertConfigured();
    await resend("/emails", message(
      { email: data.to, name: null, unsubscribe_token: "test" }, `[Test] ${data.subject}`, data.body));
    return { ok: true };
  });

export const emailSend = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ ...draft, ids: z.array(z.string().uuid()).min(1).max(1000) }).parse(d))
  .handler(async ({ data }) => {
    assertAdmin(data.token);
    assertConfigured();
    const sb = await db();

    const people: any[] = [];
    for (let i = 0; i < data.ids.length; i += 100) {
      const { data: rows, error } = await sb.from("email_contacts")
        .select("email, name, unsubscribe_token")
        .in("id", data.ids.slice(i, i + 100)).eq("subscribed", true);
      if (error) throw new Error(error.message);
      people.push(...rows);
    }
    if (!people.length) throw new Error("No subscribed contacts selected.");

    const { data: campaign, error } = await sb.from("email_campaigns")
      .insert({ subject: data.subject, body: data.body, total: people.length })
      .select("id").single();
    if (error) throw new Error(error.message);

    let sent = 0;
    let problem: string | null = null;
    for (let i = 0; i < people.length; i += 100) {
      const chunk = people.slice(i, i + 100);
      try {
        await resend("/emails/batch", chunk.map((c) => message(c, data.subject, data.body)), `${campaign.id}-${i}`);
        sent += chunk.length;
      } catch (e) {
        problem = e instanceof Error ? e.message : "Send failed";
        break; // Usually a quota or configuration error, so stop here.
      }
      await new Promise((r) => setTimeout(r, 250));
    }
    const result = { sent, failed: people.length - sent, error: problem };
    const { error: logError } = await sb.from("email_campaigns").update(result).eq("id", campaign.id);
    if (logError) console.error("Could not save campaign result", logError.message);
    return result;
  });
