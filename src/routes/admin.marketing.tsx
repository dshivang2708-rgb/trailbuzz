import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { AdminShell, AdminHeader } from "@/components/AdminShell";
import { useRequireAdmin, getAdminToken } from "@/lib/admin-client";
import {
  emailData, emailAddContacts, emailImportEnquiries, emailDeleteContact, emailSendTest, emailSend,
} from "@/lib/email.functions";
import { formatDate } from "@/lib/format";

export const Route = createFileRoute("/admin/marketing")({
  head: () => ({ meta: [{ title: "Email Marketing — TrailBuzz Admin" }] }),
  component: Marketing,
});

const box = "rounded-2xl border bg-card p-5 space-y-3";
const field = "w-full rounded-lg border bg-background px-3 py-2 text-sm";
const btn = "rounded-lg border bg-card px-4 py-2 text-sm font-medium hover:bg-muted disabled:opacity-50";

function Marketing() {
  const ready = useRequireAdmin();
  const qc = useQueryClient();
  const load = useServerFn(emailData);
  const add = useServerFn(emailAddContacts);
  const importEnquiries = useServerFn(emailImportEnquiries);
  const remove = useServerFn(emailDeleteContact);
  const sendTest = useServerFn(emailSendTest);
  const send = useServerFn(emailSend);

  const [paste, setPaste] = useState("");
  const [tag, setTag] = useState("");
  const [search, setSearch] = useState("");
  const [count, setCount] = useState("");
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("Hi {{name}},\n\n");
  const [testTo, setTestTo] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  const { data, error } = useQuery({
    queryKey: ["admin-email"],
    queryFn: () => load({ data: { token: getAdminToken() ?? "" } }),
    enabled: ready,
  });

  if (!ready) return null;

  const token = getAdminToken() ?? "";
  const contacts = data?.contacts ?? [];
  const q = search.toLowerCase();
  const shown = contacts.filter((c) => `${c.name} ${c.email} ${c.tag}`.toLowerCase().includes(q));
  const eligible = shown.filter((c) => c.subscribed);
  const ids = contacts.filter((c) => c.subscribed && picked.has(c.id)).map((c) => c.id);

  async function run(task: () => Promise<string>) {
    setBusy(true);
    setNote("Working…");
    try {
      setNote(await task());
    } catch (e) {
      setNote(e instanceof Error ? e.message : "Something went wrong");
    }
    await qc.invalidateQueries({ queryKey: ["admin-email"] });
    setBusy(false);
  }

  const addPasted = () =>
    run(async () => {
      const lines = paste.split("\n").map((l) => l.trim()).filter(Boolean);
      const rows = lines.flatMap((l) => {
        const parts = l.split(/[,;\t]/).map((p) => p.trim());
        const email = parts.find((p) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(p));
        if (!email) return [];
        const name = parts.find((p) => p !== email) || undefined;
        return [{ email, name, tag: tag || undefined }];
      });
      if (!rows.length) return "No email addresses found.";
      const r = await add({ data: { token, contacts: rows } });
      setPaste("");
      return `Added ${r.added}. ${lines.length - r.added} skipped (duplicate or invalid).`;
    });

  const sendNow = () => {
    if (!window.confirm(`Send "${subject}" to ${ids.length} people?`)) return;
    void run(async () => {
      const r = await send({ data: { token, subject, body, ids } });
      setPicked(new Set());
      return `Sent ${r.sent}, not sent ${r.failed}. ${r.error ?? ""}`;
    });
  };

  const toggle = (id: string) => {
    const next = new Set(picked);
    if (!next.delete(id)) next.add(id);
    setPicked(next);
  };

  return (
    <AdminShell>
      <AdminHeader title="Email Marketing" subtitle={`${contacts.length} contacts`} />
      {error && <p className="mb-4 text-destructive">{error.message}</p>}
      {data && !data.configured && (
        <p className="mb-4 text-amber-600">Sending is off until RESEND_API_KEY and EMAIL_FROM are set.</p>
      )}
      {note && <p role="status" className="mb-4 rounded-lg bg-muted p-3 text-sm">{note}</p>}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className={box}>
          <h3 className="font-semibold">Add contacts</h3>
          <textarea className={field} rows={4} value={paste} onChange={(e) => setPaste(e.target.value)}
            placeholder={"One per line:\nAsha, asha@example.com"} />
          <input className={field} value={tag} maxLength={60} onChange={(e) => setTag(e.target.value)} placeholder="Tag (optional)" />
          <div className="flex flex-wrap gap-2">
            <button className={btn} disabled={busy || !paste.trim()} onClick={addPasted}>Add</button>
            <button className={btn} disabled={busy} onClick={() => run(async () => {
              const r = await importEnquiries({ data: { token } });
              return `Imported ${r.added} from enquiries.`;
            })}>Import from enquiries</button>
          </div>
        </div>

        <div className={box}>
          <h3 className="font-semibold">Write email</h3>
          <input className={field} value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" />
          <textarea className={field} rows={7} value={body} onChange={(e) => setBody(e.target.value)} />
          <p className="text-xs text-muted-foreground">{"{{name}}"} becomes the contact’s name. An unsubscribe link is added.</p>
          <div className="flex flex-wrap gap-2">
            <input className={`${field} flex-1`} type="email" value={testTo} onChange={(e) => setTestTo(e.target.value)} placeholder="Test address" />
            <button className={btn} disabled={busy || !subject.trim() || !body.trim() || !testTo}
              onClick={() => run(async () => {
                await sendTest({ data: { token, subject, body, to: testTo } });
                return "Test email sent.";
              })}>Send test</button>
          </div>
          <button className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-50"
            disabled={busy || !ids.length || ids.length > 1000 || !subject.trim() || !body.trim()} onClick={sendNow}>
            Send to {ids.length} selected
          </button>
          <p className="text-xs text-muted-foreground">Up to 1,000 per send.</p>
        </div>
      </div>

      <div className={`${box} mt-6`}>
        <h3 className="font-semibold">Choose recipients</h3>
        <input className={field} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, email or tag" />
        <div className="flex flex-wrap items-center gap-2">
          <button className={btn} onClick={() => setPicked(new Set(eligible.map((c) => c.id)))}>Select all shown ({eligible.length})</button>
          <input className={`${field} !w-28`} type="number" min={1} value={count} onChange={(e) => setCount(e.target.value)} placeholder="How many" />
          <button className={btn} disabled={!(Number(count) > 0)}
            onClick={() => setPicked(new Set(eligible.slice(0, Math.floor(Number(count))).map((c) => c.id)))}>Select first N</button>
          <button className={btn} onClick={() => setPicked(new Set())}>Clear</button>
        </div>
        <div className="max-h-96 overflow-auto">
          {shown.slice(0, 500).map((c) => (
            <div key={c.id} className="flex items-center gap-3 border-b py-2 text-sm">
              <input type="checkbox" aria-label={c.email} disabled={!c.subscribed} checked={picked.has(c.id)} onChange={() => toggle(c.id)} />
              <span className="min-w-0 flex-1 truncate">
                {c.name ? `${c.name} · ` : ""}{c.email}{c.tag ? ` · ${c.tag}` : ""}{c.subscribed ? "" : " · unsubscribed"}
              </span>
              <button className="text-destructive" disabled={busy}
                onClick={() => window.confirm(`Delete ${c.email}?`) && run(async () => {
                  await remove({ data: { token, id: c.id } });
                  return "Contact deleted.";
                })}>Delete</button>
            </div>
          ))}
          {shown.length > 500 && <p className="py-2 text-xs">Showing 500 of {shown.length}. Selection buttons cover all matches.</p>}
        </div>
      </div>

      <div className={`${box} mt-6`}>
        <h3 className="font-semibold">Send history</h3>
        {(data?.campaigns ?? []).map((c) => (
          <div key={c.id} className="border-b pb-2 text-sm">
            <div className="font-medium">{c.subject}</div>
            <div className="text-muted-foreground">{formatDate(c.created_at)} · {c.sent} of {c.total} sent{c.error ? ` · ${c.error}` : ""}</div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
