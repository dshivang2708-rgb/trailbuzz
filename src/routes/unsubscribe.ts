import { createFileRoute } from "@tanstack/react-router";

const page = (content: string) =>
  new Response(
    `<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><title>Unsubscribe - TrailBuzz</title><body style="font-family:sans-serif;text-align:center;padding:48px 16px">${content}</body>`,
    { headers: { "Content-Type": "text/html; charset=utf-8" } },
  );

export const Route = createFileRoute("/unsubscribe")({
  server: {
    handlers: {
      // A button, so that email link scanners do not unsubscribe people.
      GET: async () =>
        page(`<h1>Unsubscribe from TrailBuzz emails?</h1><form method="post"><button style="padding:12px 24px">Unsubscribe</button></form>`),
      POST: async ({ request }) => {
        const token = new URL(request.url).searchParams.get("token") ?? "";
        if (/^[0-9a-f-]{36}$/i.test(token)) {
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const { error } = await (supabaseAdmin as any)
            .from("email_contacts").update({ subscribed: false }).eq("unsubscribe_token", token);
          if (error) return new Response("Please try again later.", { status: 500 });
        }
        return page("<h1>You are unsubscribed.</h1>");
      },
    },
  },
});
