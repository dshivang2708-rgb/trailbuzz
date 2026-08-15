import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { P as PACKAGE_CATEGORIES, D as DIFFICULTIES, p as packagesQuery } from "./router-C9n90t1R.mjs";
import { P as PackageCard } from "./PackageCard-C4ZxGSC5.mjs";
import { P as PageHero } from "./PageHero-Cklv31W8.mjs";
import { R as Reveal } from "./Reveal-C3W7eDqh.mjs";
import "../_libs/sonner.mjs";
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
import "../_libs/lucide-react.mjs";
import "./format-Bt_1lFKG.mjs";
function Packages() {
  const {
    data,
    isLoading
  } = useQuery(packagesQuery);
  const [cat, setCat] = reactExports.useState("All");
  const [diff, setDiff] = reactExports.useState("All");
  const [dur, setDur] = reactExports.useState("All");
  const [sort, setSort] = reactExports.useState("popular");
  const list = reactExports.useMemo(() => {
    let r = [...data ?? []];
    if (cat !== "All") r = r.filter((p) => p.category === cat);
    if (diff !== "All") r = r.filter((p) => p.difficulty === diff);
    if (dur !== "All") {
      r = r.filter((p) => {
        const d = p.duration_days ?? 0;
        if (dur === "1-3") return d <= 3;
        if (dur === "4-7") return d >= 4 && d <= 7;
        return d >= 8;
      });
    }
    if (sort === "low") r.sort((a, b) => (a.price_per_person ?? 0) - (b.price_per_person ?? 0));
    if (sort === "high") r.sort((a, b) => (b.price_per_person ?? 0) - (a.price_per_person ?? 0));
    if (sort === "popular") r.sort((a, b) => Number(b.is_featured) - Number(a.is_featured));
    return r;
  }, [data, cat, diff, dur, sort]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHero, { title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      "Curated ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent italic", children: "Journeys" })
    ] }), subtitle: "Hand-crafted experiences across North India — pick your pace and theme.", image: "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?w=1920&q=80" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 py-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 flex flex-wrap items-center gap-3 rounded-2xl bg-card p-4 shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Select, { label: "Category", value: cat, onChange: setCat, options: ["All", ...PACKAGE_CATEGORIES] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Select, { label: "Difficulty", value: diff, onChange: setDiff, options: ["All", ...DIFFICULTIES] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Select, { label: "Duration", value: dur, onChange: setDur, options: ["All", "1-3", "4-7", "8+"] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Select, { label: "Sort", value: sort, onChange: setSort, options: ["popular", "low", "high"], display: (v) => ({
          popular: "Most Popular",
          low: "Price: Low-High",
          high: "Price: High-Low"
        })[v] ?? v }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-sm text-muted-foreground", children: [
          list.length,
          " packages"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3", children: [
        isLoading && Array.from({
          length: 6
        }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-[360px] animate-pulse rounded-3xl bg-muted" }, i)),
        list.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i * 40, children: /* @__PURE__ */ jsxRuntimeExports.jsx(PackageCard, { pkg: p }) }, p.id)),
        !isLoading && list.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-full rounded-3xl border border-dashed py-16 text-center text-muted-foreground", children: "No packages match your filters." })
      ] })
    ] })
  ] });
}
function Select({
  label,
  value,
  onChange,
  options,
  display
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
      label,
      ":"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value, onChange: (e) => onChange(e.target.value), className: "rounded-lg border border-input bg-background px-3 py-1.5 outline-none focus:border-primary", children: options.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o, children: display ? display(o) : o }, o)) })
  ] });
}
export {
  Packages as component
};
