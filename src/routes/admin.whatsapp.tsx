import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { AdminShell, AdminHeader } from "@/components/AdminShell";
import { useRequireAdmin, getAdminToken } from "@/lib/admin-client";
import { whatsappData, whatsappSaveLink, whatsappSavePost, whatsappDeletePost } from "@/lib/whatsapp.functions";
import { formatDate } from "@/lib/format";

export const Route = createFileRoute("/admin/whatsapp")({
  head: () => ({ meta: [{ title: "WhatsApp — TrailBuzz Admin" }] }),
  component: WhatsApp,
});

const box = "rounded-2xl border bg-card p-5 space-y-3";
const field = "w-full rounded-lg border bg-background px-3 py-2 text-sm";
const btn = "rounded-lg border px-4 py-2 text-sm font-medium disabled:opacity-50";

function WhatsApp() {
  const ready = useRequireAdmin();
  const qc = useQueryClient();
  const load = useServerFn(whatsappData);
  const saveLink = useServerFn(whatsappSaveLink);
  const savePost = useServerFn(whatsappSavePost);
  const remove = useServerFn(whatsappDeletePost);
  const [link, setLink] = useState<string | null>(null);
  const [id, setId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [note, setNote] = useState("");

  const { data, error } = useQuery({
    queryKey: ["admin-whatsapp"],
    queryFn: () => load({ data: { token: getAdminToken() ?? "" } }),
    enabled: ready,
  });

  if (!ready) return null;
  const token = getAdminToken() ?? "";
  const refresh = () => qc.invalidateQueries({ queryKey: ["admin-whatsapp"] });
  const fail = (e: unknown) => setNote(e instanceof Error ? e.message : "Something went wrong");

  const pick = (slug: string) => {
    const p = data?.packages.find((x) => x.slug === slug);
    if (!p) return;
    const next = crypto.randomUUID();
    const days = p.duration_days ? `\n🗓 ${p.duration_days} days / ${p.duration_nights ?? 0} nights` : "";
    const price = p.price_per_person ? `\n💰 ₹${Number(p.price_per_person).toLocaleString("en-IN")} per person` : "";
    setId(next);
    setMessage(`🏔 *${p.title}*${days}${price}\n\nDetails: ${window.location.origin}/packages/${p.slug}?wa=${next}`);
  };

  const clear = () => {
    setId(null);
    setMessage("");
  };

  const save = async (shared: boolean) => {
    const postId = id ?? crypto.randomUUID();
    setId(postId);
    try {
      await savePost({ data: { token, id: postId, message, shared } });
      setNote(shared ? "Saved. Choose your group in WhatsApp and press Send." : "Draft saved.");
      await refresh();
    } catch (e) {
      fail(e);
    }
  };

  return (
    <AdminShell>
      <AdminHeader title="WhatsApp" subtitle={`${data?.joinClicks ?? 0} Join button clicks`} />
      {error && <p className="mb-4 text-destructive">{error.message}</p>}
      {note && <p role="status" className="mb-4 rounded-lg bg-muted p-3 text-sm">{note}</p>}

      <div className={`${box} mb-6 max-w-xl`}>
        <h3 className="font-semibold">Community invite link</h3>
        <input className={field} value={link ?? data?.link ?? ""} onChange={(e) => setLink(e.target.value)}
          placeholder="https://chat.whatsapp.com/…" />
        <button className={btn} disabled={link === null} onClick={() =>
          saveLink({ data: { token, link: link ?? "" } }).then(async () => {
            setNote("Invite link saved.");
            await refresh();
          }, fail)}>Save link</button>
      </div>

      <div className={`${box} max-w-xl`}>
        <h3 className="font-semibold">Write a post</h3>
        <select className={field} value="" onChange={(e) => pick(e.target.value)}>
          <option value="">Fill from a package…</option>
          {data?.packages.map((p) => <option key={p.slug} value={p.slug}>{p.title}</option>)}
        </select>
        <textarea className={field} rows={8} maxLength={4000} value={message} onChange={(e) => setMessage(e.target.value)} />
        <div className="flex flex-wrap gap-2">
          {/* A real link, so the browser does not block it as a pop-up. */}
          {message.trim() && (
            <a className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
              href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer"
              onClick={() => void save(true)}>Share on WhatsApp</a>
          )}
          <button className={btn} disabled={!message.trim()} onClick={() => void save(false)}>Save draft</button>
          <button className={btn} onClick={clear}>New post</button>
        </div>
      </div>

      <div className={`${box} mt-6`}>
        <h3 className="font-semibold">Posts</h3>
        {data?.posts.map((p) => (
          <div key={p.id} className="border-b pb-2 text-sm">
            <p className="line-clamp-2 whitespace-pre-wrap">{p.message}</p>
            <div className="mt-1 flex flex-wrap gap-3 text-muted-foreground">
              <span>{p.shared_at ? `Opened in WhatsApp ${formatDate(p.shared_at)}` : "Draft"}</span>
              <span>{p.clicks} link visits</span>
              <button className="text-primary" onClick={() => { setId(p.id); setMessage(p.message); window.scrollTo(0, 0); }}>Use</button>
              <button className="text-destructive" onClick={() =>
                window.confirm("Delete this post?") &&
                remove({ data: { token, id: p.id } }).then(async () => {
                  if (p.id === id) clear();
                  await refresh();
                }, fail)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
