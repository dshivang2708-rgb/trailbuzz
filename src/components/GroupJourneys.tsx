import { useQuery } from "@tanstack/react-query";
import { CalendarDays, Bus, MapPin } from "lucide-react";
import { publicGroupJourneys } from "@/lib/group.functions";
import { useEnquiry } from "@/components/EnquiryContext";

const day = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  });
const lines = (s: string) => s.split("\n").map((l) => l.trim()).filter(Boolean);

export function GroupJourneys() {
  const { open } = useEnquiry();
  const { data } = useQuery({ queryKey: ["group-journeys"], queryFn: () => publicGroupJourneys() });
  if (!data?.length) return null;

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold tracking-widest text-teal">TRAVEL TOGETHER</p>
        <h2 className="mt-3 font-serif text-3xl md:text-4xl">
          Upcoming Group <span className="heading-accent">Departures</span>
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.map((j) => {
            const left = j.total_seats - j.booked_seats;
            const nights = (Date.parse(j.end_date) - Date.parse(j.start_date)) / 864e5;
            const stops = lines(j.stops);
            return (
              <article key={j.id} className="flex flex-col overflow-hidden rounded-3xl border bg-card">
                {j.image_url && <img src={j.image_url} alt={j.destination} loading="lazy" className="h-44 w-full object-cover" />}
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <h3 className="font-serif text-xl font-bold">{j.title}</h3>
                  <p className="flex items-center gap-2 text-sm"><MapPin size={16} />{j.departure_city} → {j.destination}</p>
                  <p className="flex items-center gap-2 text-sm"><CalendarDays size={16} />{day(j.start_date)} – {day(j.end_date)} · {nights + 1}D/{nights}N</p>
                  <p className="flex items-center gap-2 text-sm"><Bus size={16} />{j.vehicle}</p>
                  <div>
                    <p className="text-sm font-semibold">{left > 0 ? `${left} of ${j.total_seats} seats available` : "Sold out"}</p>
                    <div className="mt-1 h-2 rounded bg-muted">
                      <div className="h-2 rounded bg-primary" style={{ width: `${(j.booked_seats / j.total_seats) * 100}%` }} />
                    </div>
                  </div>
                  <details className="text-sm">
                    <summary className="cursor-pointer font-semibold">Stops and details</summary>
                    {j.pickup_point && <p className="mt-2">Pickup: {j.pickup_point}</p>}
                    {stops.length > 0 && <ol className="mt-2 list-decimal pl-5">{stops.map((s, i) => <li key={i}>{s}</li>)}</ol>}
                    {j.inclusions && <p className="mt-2 whitespace-pre-line"><strong>Includes:</strong> {j.inclusions}</p>}
                    {j.notes && <p className="mt-2 whitespace-pre-line">{j.notes}</p>}
                  </details>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                    <span className="font-serif text-xl font-bold text-primary">
                      {j.price ? `₹${j.price.toLocaleString("en-IN")}` : "On request"}
                      {j.price > 0 && <small className="text-xs font-normal"> / person</small>}
                    </span>
                    <button className="btn-primary text-sm" onClick={() => open({ source: "group-journey", packageName: `${j.title} (${day(j.start_date)})` })}>
                      {left > 0 ? "Reserve seat" : "Join waitlist"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
