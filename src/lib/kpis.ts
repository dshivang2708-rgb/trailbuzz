// Pure KPI maths for the admin dashboard. Days and months follow India time.
const DAY = 864e5;
const IST = 5.5 * 36e5;

export type KpiEnquiry = {
  created_at: string | null;
  status: string | null;
  package_name: string | null;
  num_travelers?: number | null;
};
export type KpiVisit = { visited_at: string | null; session_id: string | null; page: string };

const time = (v: string | null) => (v ? new Date(v).getTime() : 0);
const month = (t: number) => new Date(t + IST).toISOString().slice(0, 7);
const pct = (part: number, whole: number) => (whole ? Math.round((part / whole) * 1000) / 10 : 0);

function top(names: string[]) {
  const m = new Map<string, number>();
  for (const n of names) m.set(n, (m.get(n) ?? 0) + 1);
  return [...m].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name, value]) => ({ name, value }));
}

export function buildKpis(enquiries: KpiEnquiry[], visits: KpiVisit[], now = Date.now()) {
  const period = (from: number, to: number) => {
    const inside = (t: number) => t > from && t <= to;
    const e = enquiries.filter((x) => inside(time(x.created_at)));
    const v = visits.filter((x) => inside(time(x.visited_at)));
    const visitors = new Set(v.map((x) => x.session_id).filter(Boolean)).size;
    const converted = e.filter((x) => x.status === "converted");
    return {
      enquiries: e.length,
      visitors,
      views: v.length,
      converted: converted.length,
      enquiryRate: pct(e.length, visitors),
      conversionRate: pct(converted.length, e.length),
      travellers: converted.reduce((s, x) => s + (x.num_travelers ?? 0), 0),
    };
  };

  const pending = enquiries.filter((e) => (e.status ?? "new") === "new");

  const d = new Date(now + IST);
  const monthly = Array.from({ length: 6 }, (_, i) => {
    const m = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - 5 + i, 1));
    const key = m.toISOString().slice(0, 7);
    const rows = enquiries.filter((e) => month(time(e.created_at)) === key);
    return {
      month: m.toLocaleString("en-IN", { month: "short", timeZone: "UTC" }),
      enquiries: rows.length,
      converted: rows.filter((e) => e.status === "converted").length,
    };
  });

  return {
    current: period(now - 30 * DAY, now),
    previous: period(now - 60 * DAY, now - 30 * DAY),
    pending: pending.length,
    overdue: pending.filter((e) => now - time(e.created_at) > DAY).length,
    pipeline: ["new", "contacted", "converted", "closed"].map((name) => ({
      name,
      value: enquiries.filter((e) => (e.status ?? "new") === name).length,
    })),
    monthly,
    topPackages: top(enquiries.map((e) => e.package_name || "General")),
    topPages: top(
      visits.filter((v) => time(v.visited_at) > now - 30 * DAY).map((v) => v.page),
    ),
  };
}
