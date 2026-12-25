import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { assertAdmin } from "./admin-auth.server";

// Untyped client: the new tables are not in the generated types yet.
async function db(): Promise<any> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

const fcmToken = z.string().min(20).max(4096).regex(/^[\w:-]+$/);

export const pushSubscribe = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ token: fcmToken, device: z.enum(["mobile", "desktop"]) }).parse(d))
  .handler(async ({ data }) => {
    const { error } = await (await db()).from("push_subscribers")
      .upsert({ token: data.token, device: data.device, active: true }, { onConflict: "token" });
    if (error) throw new Error("Could not save subscription");
    return { ok: true };
  });

const audience = z.enum(["all", "mobile", "desktop"]);

export const pushData = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ token: z.string() }).parse(d))
  .handler(async ({ data }) => {
    assertAdmin(data.token);
    const sb = await db();
    const count = async (device?: string) => {
      let q = sb.from("push_subscribers").select("id", { count: "exact", head: true }).eq("active", true);
      if (device) q = q.eq("device", device);
      const { count: n, error } = await q;
      if (error) throw new Error(error.message);
      return (n ?? 0) as number;
    };
    const { data: campaigns, error } = await sb.from("push_campaigns")
      .select("*").order("created_at", { ascending: false }).limit(20);
    if (error) throw new Error(error.message);
    return {
      counts: { all: await count(), mobile: await count("mobile"), desktop: await count("desktop") },
      campaigns: campaigns as any[],
      configured: Boolean(process.env.FIREBASE_SERVICE_ACCOUNT),
    };
  });

// Exchanges the Firebase service account for a short-lived Google access token.
async function firebaseAccess() {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!raw) throw new Error("Set FIREBASE_SERVICE_ACCOUNT first.");
  let account: { client_email: string; private_key: string; project_id: string };
  try {
    account = JSON.parse(raw);
  } catch {
    // Do not echo the parse error: it can contain parts of the secret.
    throw new Error("FIREBASE_SERVICE_ACCOUNT is not valid JSON.");
  }
  const { createSign } = await import("node:crypto");
  const part = (o: unknown) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${part({ alg: "RS256", typ: "JWT" })}.${part({
    iss: account.client_email,
    scope: "https://www.googleapis.com/auth/firebase.messaging",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  })}`;
  const signature = createSign("RSA-SHA256").update(unsigned).sign(account.private_key, "base64url");
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsigned}.${signature}`,
    }),
  });
  if (!res.ok) throw new Error(`Google sign-in failed (${res.status})`);
  const { access_token } = (await res.json()) as { access_token: string };
  return { access: access_token, project: account.project_id };
}

export const pushSend = createServerFn({ method: "POST" })
  .validator((d: unknown) =>
    z.object({
      token: z.string(),
      title: z.string().trim().min(1).max(80),
      body: z.string().trim().min(1).max(240),
      url: z.string().trim().max(500).regex(/^(https:\/\/|\/(?!\/))/, "Link must start with / or https://"),
      audience,
      limit: z.number().int().min(1).max(1000),
      testToken: fcmToken.optional(),
    }).parse(d),
  )
  .handler(async ({ data }) => {
    assertAdmin(data.token);
    const firebase = await firebaseAccess();
    const sb = await db();

    let targets: string[];
    if (data.testToken) targets = [data.testToken];
    else {
      let q = sb.from("push_subscribers").select("token").eq("active", true)
        .order("created_at", { ascending: false }).limit(data.limit);
      if (data.audience !== "all") q = q.eq("device", data.audience);
      const { data: rows, error } = await q;
      if (error) throw new Error(error.message);
      targets = rows.map((r: { token: string }) => r.token);
    }
    if (!targets.length) throw new Error("No subscribers yet.");

    let campaignId: string | null = null;
    if (!data.testToken) {
      const { data: row, error } = await sb.from("push_campaigns")
        .insert({ title: data.title, body: data.body, url: data.url, total: targets.length })
        .select("id").single();
      if (error) throw new Error(error.message);
      campaignId = row.id;
    }

    let sent = 0;
    let problem: string | null = null;
    const dead: string[] = [];
    async function sendOne(to: string) {
      try {
        const res = await fetch(`https://fcm.googleapis.com/v1/projects/${firebase.project}/messages:send`, {
          method: "POST",
          headers: { Authorization: `Bearer ${firebase.access}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            message: {
              token: to,
              data: { title: data.title, body: data.body, url: data.url },
              webpush: { headers: { TTL: "86400", Urgency: "high" } },
            },
          }),
        });
        if (res.ok) return void sent++;
        const text = await res.text();
        if (text.includes("UNREGISTERED")) dead.push(to);
        else problem = `Firebase ${res.status}: ${text.slice(0, 300)}`;
      } catch {
        problem = "Network error while sending";
      }
    }
    for (let i = 0; i < targets.length; i += 25) await Promise.all(targets.slice(i, i + 25).map(sendOne));

    // Remove browsers that no longer accept notifications from future sends.
    for (let i = 0; i < dead.length; i += 25) {
      const { error } = await sb.from("push_subscribers").update({ active: false }).in("token", dead.slice(i, i + 25));
      if (error) console.error("Could not deactivate tokens", error.message);
    }
    const result = { sent, failed: targets.length - sent, error: problem as string | null };
    if (campaignId) {
      const { error } = await sb.from("push_campaigns").update(result).eq("id", campaignId);
      if (error) console.error("Could not save push result", error.message);
    }
    return result;
  });
