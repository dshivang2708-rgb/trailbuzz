import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Instagram, MessageCircle, Heart } from "lucide-react";
import { AdminShell, AdminHeader } from "@/components/AdminShell";
import { useRequireAdmin, getAdminToken } from "@/lib/admin-client";
import {
  instagramData, instagramPublish, instagramComments, instagramReply, whatsappAccount, whatsappSend,
} from "@/lib/social.functions";
import { whatsappData } from "@/lib/whatsapp.functions";

export const Route = createFileRoute("/admin/social")({
  head: () => ({ meta: [{ title: "Social Media — TrailBuzz Admin" }] }),
  component: Social,
});

const box = "rounded-2xl border bg-card p-5 space-y-3";
const field = "w-full rounded-lg border bg-background px-3 py-2 text-sm";
const primary = "rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50";

function useAction(key: string) {
  const qc = useQueryClient();
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const run = async (task: () => Promise<unknown>, done: string) => {
    setBusy(true);
    setNote("Working…");
    try {
      await task();
      setNote(done);
      await qc.invalidateQueries({ queryKey: [key] });
      return true;
    } catch (e) {
      setNote(e instanceof Error ? e.message : "Something went wrong");
      return false;
    } finally {
      setBusy(false);
    }
  };
  return { busy, note, run };
}

function InstagramTab() {
  const load = useServerFn(instagramData);
  const publish = useServerFn(instagramPublish);
  const comments = useServerFn(instagramComments);
  const reply = useServerFn(instagramReply);
  const packages = useServerFn(whatsappData);
  const { busy, note, run } = useAction("admin-instagram");
  const [imageUrl, setImageUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [open, setOpen] = useState<{ id: string; list: any[] } | null>(null);
  const [answer, setAnswer] = useState<Record<string, string>>({});
  const token = getAdminToken() ?? "";

  const { data, error } = useQuery({ queryKey: ["admin-instagram"], queryFn: () => load({ data: { token } }) });
  const { data: site } = useQuery({ queryKey: ["admin-whatsapp"], queryFn: () => packages({ data: { token } }) });

  if (error) return <p className="text-destructive">{error.message}</p>;
  if (!data) return <p>Loading…</p>;
  if (!data.connected) return <p className={box}>Instagram is not connected. Add INSTAGRAM_ACCESS_TOKEN in Vercel and redeploy.</p>;

  return (
    <div className="space-y-6">
      <div className={`${box} !flex items-center gap-4 !space-y-0`}>
        {data.account.profile_picture_url && <img src={data.account.profile_picture_url} alt="" className="h-14 w-14 rounded-full" />}
        <div>
          <p className="font-semibold">@{data.account.username}</p>
          <p className="text-sm text-muted-foreground">{data.account.followers_count} followers · {data.account.media_count} posts</p>
        </div>
      </div>
      {note && <p role="status" className="rounded-lg bg-muted p-3 text-sm">{note}</p>}

      <div className={`${box} max-w-xl`}>
        <h3 className="font-semibold">New post</h3>
        <select className={field} value="" onChange={(e) => {
          const p = site?.packages.find((x) => x.slug === e.target.value);
          if (p) setCaption(`${p.title}\n\nDetails at trailbuzz.in/packages/${p.slug}\n\n#TrailBuzz #Travel`);
        }}>
          <option value="">Start the caption from a package…</option>
          {site?.packages.map((p) => <option key={p.slug} value={p.slug}>{p.title}</option>)}
        </select>
        <input className={field} value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="Public JPEG image link (https)" />
        {imageUrl.startsWith("https://") && <img src={imageUrl} alt="Preview" className="max-h-60 rounded-lg" />}
        <textarea className={field} rows={5} maxLength={2200} value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Caption" />
        <button className={primary} disabled={busy || !imageUrl.startsWith("https://")}
          onClick={async () => {
            if (!window.confirm("Publish this to Instagram now?")) return;
            if (await run(() => publish({ data: { token, imageUrl, caption } }), "Published.")) {
              setImageUrl("");
              setCaption("");
            }
          }}>Publish</button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.media.map((m) => (
          <div key={m.id} className="overflow-hidden rounded-2xl border bg-card">
            <a href={m.permalink} target="_blank" rel="noopener noreferrer">
              <img src={m.thumbnail_url || m.media_url} alt="" loading="lazy" className="aspect-square w-full object-cover" />
            </a>
            <div className="space-y-2 p-3 text-sm">
              <p className="line-clamp-2">{m.caption}</p>
              <p className="flex items-center gap-3 text-muted-foreground">
                <span className="flex items-center gap-1"><Heart size={14} />{m.like_count ?? "–"}</span>
                <button className="flex items-center gap-1 text-primary" onClick={() =>
                  run(async () => setOpen({ id: m.id, list: await comments({ data: { token, mediaId: m.id } }) }), "")}>
                  <MessageCircle size={14} />{m.comments_count} comments
                </button>
              </p>
              {(open && open.id === m.id ? open.list : []).map((c) => (
                <div key={c.id} className="border-t pt-2">
                  <p><strong>{c.username}</strong> {c.text}</p>
                  <div className="mt-1 flex gap-2">
                    <input className={field} aria-label={`Reply to ${c.username}`} value={answer[c.id] ?? ""} onChange={(e) => setAnswer({ ...answer, [c.id]: e.target.value })} />
                    <button className="text-primary" disabled={busy || !answer[c.id]?.trim()} onClick={async () => {
                      if (await run(() => reply({ data: { token, commentId: c.id, message: answer[c.id] } }), "Reply posted."))
                        setAnswer({ ...answer, [c.id]: "" });
                    }}>Reply</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WhatsAppTab() {
  const load = useServerFn(whatsappAccount);
  const send = useServerFn(whatsappSend);
  const { busy, note, run } = useAction("admin-wa-inbox");
  const [to, setTo] = useState("");
  const [text, setText] = useState("");
  const [template, setTemplate] = useState("");
  const [language, setLanguage] = useState("en_US");
  const token = getAdminToken() ?? "";
  const { data, error } = useQuery({
    queryKey: ["admin-wa-inbox"],
    queryFn: () => load({ data: { token } }),
    refetchInterval: 20000,
  });

  if (error) return <p className="text-destructive">{error.message}</p>;
  if (!data) return <p>Loading…</p>;

  const chats = [...new Set(data.messages.map((m) => m.phone))];
  const thread = data.messages.filter((m) => m.phone === to).reverse();

  return (
    <div className="space-y-4">
      <p className={box}>
        {data.account
          ? `${data.account.verified_name} · ${data.account.display_phone_number} · quality ${data.account.quality_rating}`
          : "WhatsApp is not connected. Add the WhatsApp keys in Vercel and redeploy."}
      </p>
      {note && <p role="status" className="rounded-lg bg-muted p-3 text-sm">{note}</p>}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className={box}>
          <h3 className="font-semibold">Chats</h3>
          {chats.length === 0 && <p className="text-sm text-muted-foreground">No messages yet.</p>}
          {chats.map((n) => (
            <button key={n} onClick={() => setTo(n)} className={`block w-full rounded-lg p-2 text-left text-sm ${to === n ? "bg-muted" : ""}`}>
              {data.messages.find((m) => m.phone === n && m.name)?.name || n}
              <span className="block truncate text-xs text-muted-foreground">{data.messages.find((m) => m.phone === n)?.body}</span>
            </button>
          ))}
        </div>
        <div className={`${box} lg:col-span-2`}>
          <input className={field} value={to} onChange={(e) => setTo(e.target.value.replace(/\D/g, ""))} placeholder="Number with country code, e.g. 9198…" />
          <div className="max-h-80 space-y-2 overflow-auto">
            {thread.map((m) => (
              <div key={m.id} className={`w-fit max-w-[80%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm ${m.direction === "out" ? "ml-auto bg-primary/15" : "bg-muted"}`}>
                {m.body}
                <span className="block text-[11px] text-muted-foreground">{new Date(m.created_at).toLocaleString("en-IN")} {m.status}</span>
              </div>
            ))}
          </div>
          <textarea className={field} rows={3} value={text} disabled={!!template} onChange={(e) => setText(e.target.value)}
            placeholder="Reply (works within 24 hours of the customer's last message)" />
          <div className="flex flex-wrap gap-2">
            <input className={`${field} !w-auto flex-1`} value={template} onChange={(e) => setTemplate(e.target.value)} placeholder="Or approved template name" />
            <input className={`${field} !w-24`} value={language} onChange={(e) => setLanguage(e.target.value)} aria-label="Template language" />
          </div>
          <button className={primary} disabled={busy || !data.connected || !to || (!text.trim() && !template)}
            onClick={async () => {
              if (await run(() => send({ data: { token, to, text, template, language } }), "Sent to WhatsApp.")) setText("");
            }}>Send</button>
        </div>
      </div>
    </div>
  );
}

function Social() {
  const ready = useRequireAdmin();
  const [tab, setTab] = useState<"instagram" | "whatsapp">("instagram");
  if (!ready) return null;
  return (
    <AdminShell>
      <AdminHeader title="Social Media" subtitle="Instagram and WhatsApp Business" />
      <div className="mb-6 flex gap-2">
        {([["instagram", "Instagram", Instagram], ["whatsapp", "WhatsApp", MessageCircle]] as const).map(([id, label, Icon]) => (
          <button key={id} onClick={() => setTab(id)} aria-pressed={tab === id}
            className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${tab === id ? "bg-primary text-primary-foreground" : "bg-card"}`}>
            <Icon size={16} />{label}
          </button>
        ))}
      </div>
      {tab === "instagram" ? <InstagramTab /> : <WhatsAppTab />}
    </AdminShell>
  );
}
