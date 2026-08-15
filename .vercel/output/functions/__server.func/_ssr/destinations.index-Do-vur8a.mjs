import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { R as REGIONS, d as destinationsQuery } from "./router-C9n90t1R.mjs";
import { D as DestinationCard } from "./DestinationCard-x7sJIIdh.mjs";
import { P as PageHero } from "./PageHero-Cklv31W8.mjs";
import { R as Reveal } from "./Reveal-C3W7eDqh.mjs";
import "../_libs/sonner.mjs";
import { k as Search } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "stream";
import "crypto";
import "../_libs/isbot.mjs";
import "./client-BHmQHd0X.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
function Destinations() {
  const {
    data,
    isLoading
  } = useQuery(destinationsQuery);
  const [q, setQ] = reactExports.useState("");
  const [region, setRegion] = reactExports.useState("All");
  const list = reactExports.useMemo(() => {
    let r = data ?? [];
    if (q) r = r.filter((d) => d.name.toLowerCase().includes(q.toLowerCase()));
    if (region !== "All") r = r.filter((d) => d.region === region || d.state === region);
    return r;
  }, [data, q, region]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHero, { title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      "Discover India's ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent italic", children: "Soul" })
    ] }), subtitle: "From Himalayan valleys to desert forts — find your next destination.", image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1920&q=80" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 py-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 flex items-center gap-2 rounded-full border border-input bg-card px-4 py-2 shadow-sm md:max-w-md", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 18, className: "text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: q, onChange: (e) => setQ(e.target.value), placeholder: "Search destinations…", className: "w-full bg-transparent text-sm outline-none" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-8 flex flex-wrap gap-2", children: ["All", ...REGIONS].map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setRegion(r), className: `rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${region === r ? "bg-primary text-white" : "bg-muted text-foreground hover:bg-secondary"}`, children: r }, r)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4", children: [
        isLoading && Array.from({
          length: 4
        }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-[340px] animate-pulse rounded-3xl bg-muted" }, i)),
        list.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i * 40, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DestinationCard, { dest: d }) }, d.id)),
        !isLoading && list.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-full rounded-3xl border border-dashed py-16 text-center text-muted-foreground", children: "No destinations found." })
      ] })
    ] })
  ] });
}
export {
  Destinations as component
};
