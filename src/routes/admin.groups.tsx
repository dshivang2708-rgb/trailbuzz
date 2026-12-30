import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { AdminShell, AdminHeader } from "@/components/AdminShell";
import { useRequireAdmin, getAdminToken } from "@/lib/admin-client";
import { adminGroupData, adminGroupToggle, adminGroupSave, adminGroupDelete } from "@/lib/group.functions";

export const Route = createFileRoute("/admin/groups")({
  head: () => ({ meta: [{ title: "Group Journeys — TrailBuzz Admin" }] }),
  component: Groups,
});

const field = "w-full rounded-lg border bg-background px-3 py-2 text-sm";
const numbers = ["total_seats", "booked_seats", "price"];
const inputs = [
  ["title", "Trip title", "text"], ["destination", "Destination", "text"],
  ["departure_city", "Departure city", "text"], ["pickup_point", "Pickup point and time", "text"],
  ["start_date", "Start date", "date"], ["end_date", "End date", "date"],
  ["total_seats", "Total seats", "number"], ["booked_seats", "Seats booked", "number"],
  ["price", "Price per person (₹)", "number"], ["image_url", "Image link (https)", "url"],
] as const;
const areas = [["description", "Trip description"], ["inclusions", "Inclusions, one per line"], ["exclusions", "Exclusions, one per line"], ["notes", "Other details"]] as const;
const optional = ["pickup_point", "image_url"];

function Groups() {
  const ready = useRequireAdmin();
  const qc = useQueryClient();
  const load = useServerFn(adminGroupData);
  const toggle = useServerFn(adminGroupToggle);
  const save = useServerFn(adminGroupSave);
  const remove = useServerFn(adminGroupDelete);
  const [editing, setEditing] = useState<any>(null);
  const [note, setNote] = useState("");
  const [days, setDays] = useState<{ title: string; description: string }[]>([]);

  // Trips saved before the itinerary existed start with one entry per stop, for the admin to arrange.
  const startEditing = (j: any) => {
    setDays(j.itinerary?.length
      ? j.itinerary
      : String(j.stops ?? "").split("\n").filter((s) => s.trim()).map((s) => ({ title: s.trim(), description: "" })));
    setEditing(j);
  };
  const changeDay = (i: number, key: "title" | "description", value: string) =>
    setDays(days.map((d, n) => (n === i ? { ...d, [key]: value } : d)));

  const { data, error } = useQuery({
    queryKey: ["admin-groups"],
    queryFn: () => load({ data: { token: getAdminToken() ?? "" } }),
    enabled: ready,
  });

  if (!ready) return null;
  const token = getAdminToken() ?? "";

  const run = async (task: () => Promise<unknown>, done: string) => {
    try {
      await task();
      setNote(done);
      await qc.invalidateQueries({ queryKey: ["admin-groups"] });
      await qc.invalidateQueries({ queryKey: ["group-journeys"] });
      return true;
    } catch (e) {
      setNote(e instanceof Error ? e.message : "Something went wrong");
      return false;
    }
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, any>;
    for (const n of numbers) form[n] = Number(form[n] || 0);
    form.published = form.published === "on";
    if (editing.id) form.id = editing.id;
    form.itinerary = days.map((d, i) => ({ day: i + 1, title: d.title, description: d.description }));
    form.stops = "";
    if (await run(() => save({ data: { token, journey: form as any } }), "Journey saved.")) setEditing(null);
  };

  return (
    <AdminShell>
      <AdminHeader title="Group Journeys" subtitle="Upcoming departures" />
      {error && <p className="mb-4 text-destructive">{error.message}</p>}
      {note && <p role="status" className="mb-4 rounded-lg bg-muted p-3 text-sm">{note}</p>}

      <label className="mb-6 flex items-center gap-3 rounded-2xl border bg-card p-4 font-semibold">
        <input type="checkbox" role="switch" className="h-5 w-5" checked={data?.show ?? false} disabled={!data}
          onChange={(e) => {
            const show = e.target.checked;
            void run(() => toggle({ data: { token, show } }), show ? "Section is on." : "Section is off.");
          }} />
        Show this section on the landing page
      </label>

      <button className="mb-4 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
        onClick={() => startEditing({ published: true, vehicle: "Tempo Traveller", booked_seats: 0 })}>Add journey</button>

      {editing && (
        <form key={editing.id ?? "new"} onSubmit={submit} className="mb-6 grid gap-3 rounded-2xl border bg-card p-5 sm:grid-cols-2">
          {inputs.map(([name, label, type]) => (
            <label key={name} className="text-sm">{label}
              <input className={field} name={name} type={type} min={type === "number" ? 0 : undefined}
                required={!optional.includes(name)} defaultValue={editing[name] ?? ""} />
            </label>
          ))}
          <label className="text-sm">Vehicle
            <select className={field} name="vehicle" defaultValue={editing.vehicle}>
              <option>Tempo Traveller</option><option>Bus</option>
            </select>
          </label>
          <fieldset className="space-y-3 sm:col-span-2">
            <legend className="text-sm font-semibold">Day-by-day itinerary</legend>
            {days.map((d, i) => (
              <div key={i} className="space-y-2 rounded-xl border p-3">
                <div className="flex items-center justify-between text-sm font-semibold">
                  Day {i + 1}
                  <button type="button" className="text-destructive" onClick={() => setDays(days.filter((_, n) => n !== i))}>Remove</button>
                </div>
                <input className={field} required maxLength={160} aria-label={`Day ${i + 1} title`} placeholder="Title, e.g. Delhi to Haridwar"
                  value={d.title} onChange={(e) => changeDay(i, "title", e.target.value)} />
                <textarea className={field} rows={3} maxLength={2000} aria-label={`Day ${i + 1} details`} placeholder="What happens on this day"
                  value={d.description} onChange={(e) => changeDay(i, "description", e.target.value)} />
              </div>
            ))}
            <button type="button" className="rounded-lg border px-4 py-2 text-sm"
              onClick={() => setDays([...days, { title: "", description: "" }])}>Add day</button>
          </fieldset>
          {areas.map(([name, label]) => (
            <label key={name} className="text-sm sm:col-span-2">{label}
              <textarea className={field} name={name} rows={3} defaultValue={editing[name] ?? ""} />
            </label>
          ))}
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="published" defaultChecked={editing.published} />Published</label>
          <div className="flex gap-2 sm:col-span-2">
            <button className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Save</button>
            <button type="button" className="rounded-lg border px-4 py-2 text-sm" onClick={() => setEditing(null)}>Cancel</button>
          </div>
        </form>
      )}

      <div className="rounded-2xl border bg-card p-5">
        {data?.journeys.length === 0 && <p className="text-sm text-muted-foreground">No journeys yet.</p>}
        {data?.journeys.map((j) => (
          <div key={j.id} className="flex flex-wrap items-center gap-3 border-b py-2 text-sm">
            <span className="min-w-0 flex-1">
              <strong>{j.title}</strong> · {j.start_date} · {j.booked_seats}/{j.total_seats} booked{j.published ? "" : " · hidden"}
            </span>
            <button className="text-primary" onClick={() => { startEditing(j); window.scrollTo(0, 0); }}>Edit</button>
            <button className="text-destructive" onClick={() => window.confirm(`Delete ${j.title}?`) && void run(() => remove({ data: { token, id: j.id } }), "Deleted.")}>Delete</button>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
