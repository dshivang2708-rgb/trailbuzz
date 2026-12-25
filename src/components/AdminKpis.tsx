import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import type { buildKpis } from "@/lib/kpis";

type Kpis = ReturnType<typeof buildKpis>;

function change(now: number, before: number, unit: "%" | "pts") {
  if (!before) return "No earlier data to compare";
  const diff = unit === "%" ? ((now - before) / before) * 100 : now - before;
  const arrow = diff > 0 ? "▲" : diff < 0 ? "▼" : "•";
  return `${arrow} ${Math.abs(diff).toFixed(1)}${unit === "%" ? "%" : " pts"} vs previous 30 days`;
}

function Bars({ title, rows }: { title: string; rows: { name: string; value: number }[] }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <div className="rounded-2xl border bg-card p-5">
      <h3 className="mb-4 font-semibold">{title}</h3>
      {rows.length === 0 && <p className="text-sm text-muted-foreground">No data yet.</p>}
      {rows.map((r) => (
        <div key={r.name} className="mb-3">
          <div className="flex justify-between gap-2 text-sm">
            <span className="truncate">{r.name}</span>
            <span className="font-semibold">{r.value}</span>
          </div>
          <div className="mt-1 h-2 rounded bg-muted">
            <div className="h-2 rounded bg-primary" style={{ width: `${(r.value / max) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function AdminKpis({ k }: { k: Kpis }) {
  const c = k.current;
  const p = k.previous;
  const cards = [
    { label: "Enquiries", value: c.enquiries, hint: change(c.enquiries, p.enquiries, "%") },
    { label: "Visitors", value: c.visitors, hint: change(c.visitors, p.visitors, "%") },
    { label: "Page views", value: c.views, hint: change(c.views, p.views, "%") },
    { label: "Enquiry rate", value: `${c.enquiryRate}%`, hint: change(c.enquiryRate, p.enquiryRate, "pts") },
    { label: "Conversion rate", value: `${c.conversionRate}%`, hint: change(c.conversionRate, p.conversionRate, "pts") },
    { label: "Converted enquiries", value: c.converted, hint: change(c.converted, p.converted, "%") },
    { label: "Travellers converted", value: c.travellers, hint: change(c.travellers, p.travellers, "%") },
    { label: "Awaiting contact", value: k.pending, hint: `${k.overdue} waiting over 24 hours (all time)` },
  ];

  return (
    <section className="mb-8">
      <h2 className="mb-3 text-lg font-semibold">Progress, last 30 days</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="rounded-2xl border bg-card p-5">
            <div className="text-sm text-muted-foreground">{card.label}</div>
            <div className="mt-2 text-3xl font-bold">{card.value}</div>
            <div className="mt-1 text-xs text-muted-foreground">{card.hint}</div>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-2xl border bg-card p-5">
        <h3 className="mb-4 font-semibold">Monthly progress</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={k.monthly}>
            <XAxis dataKey="month" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Bar dataKey="enquiries" name="Enquiries" fill="hsl(173 80% 40%)" />
            <Bar dataKey="converted" name="Converted" fill="hsl(24 95% 53%)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Bars title="Enquiry pipeline (all time)" rows={k.pipeline} />
        <Bars title="Top packages (all time)" rows={k.topPackages} />
        <Bars title="Top pages (30 days)" rows={k.topPages} />
      </div>
    </section>
  );
}
