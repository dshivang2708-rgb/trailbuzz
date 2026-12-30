import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Check, X, ChevronDown } from "lucide-react";
import { publicGroupJourney } from "@/lib/group.functions";
import { day, lines, FALLBACK } from "@/components/GroupJourneys";
import { useEnquiry } from "@/components/EnquiryContext";
import { formatINR } from "@/lib/format";
import { waLink } from "@/lib/constants";
import { SITE_NAME } from "@/lib/seo";

export const Route = createFileRoute("/group-journeys/$id")({
  head: () => ({ meta: [{ title: `Group Departure — ${SITE_NAME}` }] }),
  component: GroupDetail,
});

const pill = "rounded-full bg-muted px-3 py-1 text-xs";

function GroupDetail() {
  const { id } = Route.useParams();
  const { open } = useEnquiry();
  const [openDay, setOpenDay] = useState<number | null>(0);
  const { data: j, isLoading } = useQuery({
    queryKey: ["group-journeys", id],
    queryFn: () => publicGroupJourney({ data: { id } }),
  });

  if (isLoading) return <div className="pt-32 text-center text-muted-foreground">Loading…</div>;
  if (!j)
    return (
      <div className="pt-32 pb-16 text-center">
        <p className="text-muted-foreground">This departure is not available.</p>
        <Link to="/" className="btn-primary mt-4">Back to Home</Link>
      </div>
    );

  const left = j.total_seats - j.booked_seats;
  const nights = (Date.parse(j.end_date) - Date.parse(j.start_date)) / 864e5;
  const stops = lines(j.stops);
  const itinerary = (j.itinerary ?? []) as { day: number; title: string; description: string }[];
  const inclusions = lines(j.inclusions);
  const exclusions = lines(j.exclusions ?? "");

  return (
    <div className="pt-20">
      <div className="mx-auto max-w-7xl px-6 py-6">
        <nav className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-primary">Home</Link> › <span className="text-foreground">{j.title}</span>
        </nav>
        <img src={j.image_url || FALLBACK} alt={j.title} className="mt-4 h-[360px] w-full rounded-3xl object-cover md:h-[440px]" />

        <div className="mt-8 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-teal/10 px-3 py-1 text-xs font-semibold text-teal">Group Departure</span>
              <span className={pill}>{nights + 1}D / {nights}N</span>
              <span className={pill}>{j.vehicle}</span>
            </div>
            <h1 className="mt-3 font-serif text-3xl md:text-4xl">{j.title}</h1>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              {j.departure_city} to {j.destination}, {day(j.start_date)} to {day(j.end_date)}.
              {j.pickup_point && ` Pickup: ${j.pickup_point}.`}
            </p>

            {j.description && (
              <p className="mt-4 whitespace-pre-line leading-relaxed text-muted-foreground">{j.description}</p>
            )}

            {itinerary.length > 0 && (
              <div className="mt-10">
                <h2 className="font-serif text-2xl">Day-by-Day <span className="heading-accent">Journey</span></h2>
                <div className="mt-4 space-y-3">
                  {itinerary.map((d, i) => (
                    <div key={i} className="overflow-hidden rounded-2xl border border-border">
                      <button onClick={() => setOpenDay(openDay === i ? null : i)} aria-expanded={openDay === i}
                        className="flex w-full items-center justify-between gap-3 bg-card px-5 py-4 text-left">
                        <span className="flex items-center gap-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">{d.day}</span>
                          <span className="font-semibold">{d.title}</span>
                        </span>
                        <ChevronDown size={18} className={`transition-transform ${openDay === i ? "rotate-180" : ""}`} />
                      </button>
                      {openDay === i && d.description && (
                        <div className="whitespace-pre-line bg-sand/40 px-5 py-4 text-sm text-muted-foreground">{d.description}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {itinerary.length === 0 && stops.length > 0 && (
              <div className="mt-10">
                <h2 className="font-serif text-2xl">Route and <span className="heading-accent">Stops</span></h2>
                <ol className="mt-4 space-y-3">
                  {stops.map((s, i) => (
                    <li key={i} className="flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">{i + 1}</span>
                      <span className="font-semibold">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {inclusions.length > 0 && (
              <div className="mt-10 rounded-2xl bg-card p-5 shadow-sm">
                <h3 className="font-serif text-lg">Inclusions</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {inclusions.map((it, i) => (
                    <li key={i} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-teal" />{it}</li>
                  ))}
                </ul>
              </div>
            )}
            {exclusions.length > 0 && (
              <div className="mt-6 rounded-2xl bg-card p-5 shadow-sm">
                <h3 className="font-serif text-lg">Exclusions</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {exclusions.map((it, i) => (
                    <li key={i} className="flex gap-2"><X size={16} className="mt-0.5 shrink-0 text-accent" />{it}</li>
                  ))}
                </ul>
              </div>
            )}
            {j.notes && <p className="mt-6 whitespace-pre-line text-sm text-muted-foreground">{j.notes}</p>}
          </div>

          <aside>
            <div className="sticky top-24 rounded-3xl bg-card p-6 shadow-card">
              <span className="text-xs text-muted-foreground">Starting from</span>
              <div className="text-2xl font-bold text-primary">
                {j.price ? formatINR(j.price) : "On request"}
                {j.price > 0 && <span className="text-sm font-normal text-muted-foreground">/person</span>}
              </div>
              <p className="mt-4 text-sm font-semibold">{left > 0 ? `${left} of ${j.total_seats} seats available` : "Sold out"}</p>
              <div className="mt-2 h-2 rounded bg-muted">
                <div className="h-2 rounded bg-primary" style={{ width: `${(j.booked_seats / j.total_seats) * 100}%` }} />
              </div>
              <button className="btn-primary mt-5 w-full"
                onClick={() => open({ source: "group-journey", packageName: `${j.title} (${day(j.start_date)})` })}>
                {left > 0 ? "Reserve Seat" : "Join Waitlist"}
              </button>
              <a href={waLink(`Hi TrailBuzz! I'm interested in ${j.title} on ${day(j.start_date)}.`)} target="_blank" rel="noopener noreferrer"
                className="mt-3 flex w-full items-center justify-center rounded-full bg-[#25D366] py-3 font-semibold text-white">Chat on WhatsApp</a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
