import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { f as useParams, L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { h as packagesByDestinationQuery, g as destinationBySlugQuery } from "./router-C9n90t1R.mjs";
import { P as PackageCard } from "./PackageCard-C4ZxGSC5.mjs";
import "../_libs/sonner.mjs";
import { j as Calendar, t as CloudSun, N as Navigation, s as Check } from "../_libs/lucide-react.mjs";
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
import "../_libs/tanstack__query-core.mjs";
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
import "./format-Bt_1lFKG.mjs";
const FALLBACK = "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1600&q=80";
function DestinationDetail() {
  const {
    slug
  } = useParams({
    from: "/destinations/$slug"
  });
  const {
    data: dest,
    isLoading
  } = useQuery(destinationBySlugQuery(slug));
  const {
    data: pkgs
  } = useQuery({
    ...packagesByDestinationQuery(dest?.id ?? ""),
    enabled: !!dest?.id
  });
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-32 text-center text-muted-foreground", children: "Loading…" });
  if (!dest) return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-32 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Destination not found." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/destinations", className: "btn-primary mt-4", children: "All Destinations" })
  ] });
  const images = (dest.images && dest.images.length ? dest.images : []).slice(0, 6);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative flex h-[50vh] min-h-[340px] items-end overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: dest.cover_image || FALLBACK, alt: dest.name, className: "absolute inset-0 h-full w-full object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: {
        background: "linear-gradient(135deg, rgba(45,45,45,0.8), rgba(45,45,45,0.4))"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 mx-auto w-full max-w-7xl px-6 pb-10 text-white", children: [
        dest.state && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-white/20 px-3 py-1 text-xs backdrop-blur", children: dest.state }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-3 font-serif text-4xl md:text-5xl", children: dest.name })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 py-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-10 lg:grid-cols-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-serif text-2xl", children: [
            "About ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "heading-accent", children: dest.name })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 leading-relaxed text-muted-foreground", children: dest.description || dest.short_description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 grid gap-4 sm:grid-cols-3", children: [
            dest.best_time_to_visit && /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { icon: Calendar, label: "Best Time", value: dest.best_time_to_visit }),
            dest.weather && /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { icon: CloudSun, label: "Weather", value: dest.weather }),
            dest.how_to_reach && /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { icon: Navigation, label: "How to Reach", value: dest.how_to_reach })
          ] }),
          images.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 grid grid-cols-2 gap-3 md:grid-cols-3", children: images.map((img, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: img, alt: "", className: "h-40 w-full rounded-2xl object-cover" }, i)) })
        ] }),
        dest.highlights && dest.highlights.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-3xl bg-sand/50 p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-lg", children: "Highlights" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-3 space-y-2 text-sm", children: dest.highlights.map((h, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 16, className: "mt-0.5 shrink-0 text-primary" }),
            h
          ] }, i)) })
        ] }) })
      ] }),
      pkgs && pkgs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-14", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mb-6 font-serif text-2xl", children: [
          "Packages for ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "heading-accent", children: dest.name })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3", children: pkgs.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(PackageCard, { pkg: p }, p.id)) })
      ] })
    ] })
  ] });
}
function Info({
  icon: Icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-card p-4 shadow-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18, className: "text-primary" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-xs text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium", children: value })
  ] });
}
export {
  DestinationDetail as component
};
