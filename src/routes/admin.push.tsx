import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { AdminShell, AdminHeader } from "@/components/AdminShell";
import { useRequireAdmin, getAdminToken } from "@/lib/admin-client";
import { pushData, pushSend } from "@/lib/push.functions";
import { enablePush, pushAvailable } from "@/lib/push-client";
import { formatDate } from "@/lib/format";

export const Route = createFileRoute("/admin/push")({
  head: () => ({ meta: [{ title: "Push Notifications — TrailBuzz Admin" }] }),
  component: Push,
});

const box = "rounded-2xl border bg-card p-5 space-y-3";
const field = "w-full rounded-lg border bg-background px-3 py-2 text-sm";

function Push() {
  const ready = useRequireAdmin();
  const qc = useQueryClient();
  const load = useServerFn(pushData);
  const send = useServerFn(pushSend);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [url, setUrl] = useState("/packages");
  const [audience, setAudience] = useState<"all" | "mobile" | "desktop">("all");
  const [limit, setLimit] = useState("1000");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  const { data, error } = useQuery({
    queryKey: ["admin-push"],
    queryFn: () => load({ data: { token: getAdminToken() ?? "" } }),
    enabled: ready,
  });

  if (!ready) return null;

  const max = Math.min(1000, Math.max(1, Math.floor(Number(limit)) || 1));
  const people = Math.min(max, data?.counts[audience] ?? 0);
  const filled = title.trim() && body.trim() && url.trim();

  async function deliver(testToken?: string) {
    const r = await send({
      data: { token: getAdminToken() ?? "", title, body, url, audience, limit: max, testToken },
    });
    return `Accepted by Firebase: ${r.sent}, not sent: ${r.failed}. ${r.error ?? ""}`;
  }

  async function run(task: () => Promise<string>) {
    setBusy(true);
    setNote("Working…");
    try {
      setNote(await task());
    } catch (e) {
      setNote(e instanceof Error ? e.message : "Something went wrong");
    }
    await qc.invalidateQueries({ queryKey: ["admin-push"] });
    setBusy(false);
  }

  return (
    <AdminShell>
      <AdminHeader title="Push Notifications" subtitle={`${data?.counts.all ?? 0} subscribed browsers`} />
      {error && <p className="mb-4 text-destructive">{error.message}</p>}
      {data && !data.configured && (
        <p className="mb-4 text-amber-600">Sending is off until the Firebase keys are set.</p>
      )}
      {note && <p role="status" className="mb-4 rounded-lg bg-muted p-3 text-sm">{note}</p>}

      <div className={`${box} max-w-xl`}>
        <input className={field} maxLength={80} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
        <textarea className={field} rows={3} maxLength={240} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Message" />
        <input className={field} value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Page to open, e.g. /packages" />
        <label className="block text-sm">Send to
          <select className={field} value={audience} onChange={(e) => setAudience(e.target.value as typeof audience)}>
            <option value="all">Everyone ({data?.counts.all ?? 0})</option>
            <option value="mobile">Mobile ({data?.counts.mobile ?? 0})</option>
            <option value="desktop">Desktop ({data?.counts.desktop ?? 0})</option>
          </select>
        </label>
        <label className="block text-sm">How many (newest first, up to 1,000)
          <input className={field} type="number" min={1} max={1000} value={limit} onChange={(e) => setLimit(e.target.value)} />
        </label>
        <button className="w-full rounded-lg border px-4 py-2 text-sm font-medium disabled:opacity-50" disabled={busy || !filled}
          onClick={() => run(async () => {
            if (!(await pushAvailable())) return "This browser or setup does not support notifications.";
            const mine = await enablePush();
            return mine ? deliver(mine) : "Notification permission was not given.";
          })}>Send test to this device</button>
        <button className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-50"
          disabled={busy || !filled || !people}
          onClick={() => window.confirm(`Send "${title}" to ${people} browsers?`) && run(() => deliver())}>
          Send to {people}
        </button>
      </div>

      <div className={`${box} mt-6`}>
        <h3 className="font-semibold">Send history</h3>
        {(data?.campaigns ?? []).map((c) => (
          <div key={c.id} className="border-b pb-2 text-sm">
            <div className="font-medium">{c.title}</div>
            <div className="text-muted-foreground">{formatDate(c.created_at)} · {c.sent} of {c.total} accepted{c.error ? ` · ${c.error}` : ""}</div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
