import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/whatsapp-webhook")({
  server: {
    handlers: {
      // Meta calls this once to verify the address.
      GET: async ({ request }) => {
        const q = new URL(request.url).searchParams;
        const expected = process.env.META_VERIFY_TOKEN;
        if (expected && q.get("hub.verify_token") === expected)
          return new Response(q.get("hub.challenge") ?? "");
        return new Response("Forbidden", { status: 403 });
      },
      POST: async ({ request }) => {
        const secret = process.env.META_APP_SECRET;
        const raw = await request.text();
        const { createHmac, timingSafeEqual } = await import("node:crypto");
        const sent = Buffer.from(request.headers.get("x-hub-signature-256") ?? "");
        const good = Buffer.from(`sha256=${createHmac("sha256", secret ?? "").update(raw).digest("hex")}`);
        if (!secret || sent.length !== good.length || !timingSafeEqual(sent, good))
          return new Response("Forbidden", { status: 403 });

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const table = () => (supabaseAdmin as any).from("wa_messages");
        for (const entry of JSON.parse(raw).entry ?? []) {
          for (const { value } of entry.changes ?? []) {
            for (const m of value?.messages ?? []) {
              const contact = value.contacts?.find((c: any) => c.wa_id === m.from);
              const { error } = await table().upsert(
                {
                  wa_id: m.id,
                  phone: m.from,
                  name: contact?.profile?.name ?? "",
                  direction: "in",
                  body: m.text?.body ?? `[${m.type}]`,
                },
                { onConflict: "wa_id", ignoreDuplicates: true },
              );
              // A failed status makes Meta deliver the message again.
              if (error) return new Response("Try again", { status: 500 });
            }
            for (const s of value?.statuses ?? []) await table().update({ status: s.status }).eq("wa_id", s.id);
          }
        }
        return new Response("OK");
      },
    },
  },
});
