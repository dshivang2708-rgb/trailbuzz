import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { Calendar, Clock, Users, Bus } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { publicGroupJourneys } from "@/lib/group.functions";
import { useEnquiry } from "@/components/EnquiryContext";
import { formatINR } from "@/lib/format";

export const day = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  });
export const lines = (s: string) => s.split("\n").map((l) => l.trim()).filter(Boolean);

export const FALLBACK = "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80";

// Same heading and card styles as "Our Signature Journeys" and PackageCard.
export function GroupJourneys() {
  const { open } = useEnquiry();
  const { data } = useQuery({ queryKey: ["group-journeys"], queryFn: () => publicGroupJourneys() });
  if (!data?.length) return null;

  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10">
          <p className="text-sm font-semibold tracking-widest text-teal">TRAVEL TOGETHER</p>
          <h2 className="mt-2 font-serif text-3xl md:text-4xl">
            Upcoming Group <span className="heading-accent">Departures</span>
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.map((j, i) => {
            const left = j.total_seats - j.booked_seats;
            const nights = (Date.parse(j.end_date) - Date.parse(j.start_date)) / 864e5;
            return (
              <Reveal key={j.id} delay={i * 60}>
                <div className="card-hover flex h-full flex-col overflow-hidden rounded-3xl bg-card">
                  <Link to="/group-journeys/$id" params={{ id: j.id }} className="relative block h-[220px] overflow-hidden">
                    <img src={j.image_url || FALLBACK} alt={j.title} loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-110" />
                    <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold text-white ${left > 0 ? "bg-teal" : "bg-accent"}`}>
                      {left > 0 ? `${left} seats left` : "Sold out"}
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-serif text-lg leading-snug text-foreground">
                      <Link to="/group-journeys/$id" params={{ id: j.id }}>{j.title}</Link>
                    </h3>
                    <p className="mt-3 flex items-center gap-1 text-sm font-semibold text-teal">
                      <Calendar size={14} className="shrink-0" /> {day(j.start_date)} – {day(j.end_date)}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock size={14} /> {nights + 1}D/{nights}N</span>
                      <span className="flex items-center gap-1"><Users size={14} /> {left} of {j.total_seats} available</span>
                      <span className="flex items-center gap-1"><Bus size={14} /> {j.vehicle} from {j.departure_city}</span>
                    </div>
                    <div className="mt-4">
                      <span className="text-xs text-muted-foreground">Starting from</span>
                      <div className="flex items-end gap-2">
                        <span className="text-xl font-bold text-primary">
                          {j.price ? formatINR(j.price) : "On request"}
                        </span>
                        {j.price > 0 && <span className="mb-0.5 text-xs text-muted-foreground">/person</span>}
                      </div>
                    </div>
                    <div className="mt-auto flex gap-2 pt-7">
                      <Link to="/group-journeys/$id" params={{ id: j.id }}
                        className="flex-1 rounded-full border-2 border-teal py-2 text-center text-sm font-semibold text-teal transition-colors hover:bg-teal hover:text-white">
                        View Details
                      </Link>
                      <button className="btn-primary flex-1 text-sm"
                        onClick={() => open({ source: "group-journey", packageName: `${j.title} (${day(j.start_date)})` })}>
                        {left > 0 ? "Reserve Seat" : "Waitlist"}
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
