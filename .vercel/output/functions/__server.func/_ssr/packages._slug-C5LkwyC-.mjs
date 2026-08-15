import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { f as useParams, L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { u as useEnquiry, w as waLink, B as BRAND, e as packageBySlugQuery } from "./router-C9n90t1R.mjs";
import { f as formatINR } from "./format-Bt_1lFKG.mjs";
import "../_libs/sonner.mjs";
import { r as ChevronDown, s as Check, X, P as Phone, b as Mail } from "../_libs/lucide-react.mjs";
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
const FALLBACK = "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80";
function PackageDetail() {
  const {
    slug
  } = useParams({
    from: "/packages/$slug"
  });
  const {
    data: pkg,
    isLoading
  } = useQuery(packageBySlugQuery(slug));
  const {
    open
  } = useEnquiry();
  const [travelers, setTravelers] = reactExports.useState(2);
  const [date, setDate] = reactExports.useState("");
  const [openDay, setOpenDay] = reactExports.useState(0);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-32 text-center text-muted-foreground", children: "Loading…" });
  if (!pkg) return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-32 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Package not found." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/packages", className: "btn-primary mt-4", children: "Browse Packages" })
  ] });
  const images = (pkg.images && pkg.images.length ? pkg.images : [pkg.cover_image || FALLBACK]).slice(0, 5);
  const itinerary = pkg.itinerary ?? [];
  const base = pkg.price_per_person ?? 0;
  const subtotal = base * travelers;
  const serviceFee = Math.round(subtotal * 0.03);
  const gst = Math.round((subtotal + serviceFee) * 0.05);
  const total = subtotal + serviceFee + gst;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 py-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "text-sm text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-primary", children: "Home" }),
      " ›",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/packages", className: "hover:text-primary", children: "Packages" }),
      " ›",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: pkg.title })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid gap-3 md:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: images[0], alt: pkg.title, className: "h-[360px] w-full rounded-3xl object-cover md:h-[440px]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        images.slice(1, 5).map((img, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: img, alt: "", className: "h-[176px] w-full rounded-2xl object-cover md:h-[212px]" }, i)),
        images.length < 2 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl bg-muted" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 grid gap-10 lg:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
          pkg.badge && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-accent px-3 py-1 text-xs font-semibold text-charcoal", children: pkg.badge }),
          pkg.category && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-teal/10 px-3 py-1 text-xs font-semibold text-teal", children: pkg.category }),
          pkg.duration_days != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rounded-full bg-muted px-3 py-1 text-xs", children: [
            pkg.duration_days,
            "D / ",
            pkg.duration_nights ?? pkg.duration_days - 1,
            "N"
          ] }),
          pkg.difficulty && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-muted px-3 py-1 text-xs", children: pkg.difficulty })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-3 font-serif text-3xl md:text-4xl", children: pkg.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 leading-relaxed text-muted-foreground", children: pkg.description || pkg.short_description }),
        itinerary.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-serif text-2xl", children: [
            "Day-by-Day ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "heading-accent", children: "Journey" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 space-y-3", children: itinerary.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-hidden rounded-2xl border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setOpenDay(openDay === i ? null : i), className: "flex w-full items-center justify-between gap-3 bg-card px-5 py-4 text-left", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-white", children: d.day ?? i + 1 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: d.title })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 18, className: `transition-transform ${openDay === i ? "rotate-180" : ""}` })
            ] }),
            openDay === i && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-sand/40 px-5 py-4 text-sm text-muted-foreground", children: d.description })
          ] }, i)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 grid gap-6 sm:grid-cols-2", children: [
          pkg.inclusions && pkg.inclusions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-card p-5 shadow-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-lg", children: "Inclusions" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-3 space-y-2 text-sm", children: pkg.inclusions.map((it, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 16, className: "mt-0.5 shrink-0 text-teal" }),
              it
            ] }, i)) })
          ] }),
          pkg.exclusions && pkg.exclusions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-card p-5 shadow-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-lg", children: "Exclusions" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-3 space-y-2 text-sm", children: pkg.exclusions.map((it, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 16, className: "mt-0.5 shrink-0 text-destructive" }),
              it
            ] }, i)) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky top-24 rounded-3xl bg-card p-6 shadow-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Starting from" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-2xl font-bold text-primary", children: [
              formatINR(base),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-normal text-muted-foreground", children: "/person" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-teal/10 px-3 py-1 text-xs font-semibold text-teal", children: "Best Price" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mt-5 block text-sm font-medium", children: "Travel Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: date, onChange: (e) => setDate(e.target.value), className: "mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mt-4 block text-sm font-medium", children: "Travelers" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex items-center justify-between rounded-xl border border-input px-3 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTravelers((t) => Math.max(1, t - 1)), className: "h-7 w-7 rounded-full bg-muted", children: "−" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold", children: [
            travelers,
            " ",
            travelers === 1 ? "Person" : "Persons"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTravelers((t) => t + 1), className: "h-7 w-7 rounded-full bg-muted", children: "+" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 space-y-2 border-t border-border pt-4 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: `Package × ${travelers}`, value: formatINR(subtotal) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "Service Fee", value: formatINR(serviceFee) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { label: "GST (5%)", value: formatINR(gst) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between border-t border-border pt-2 font-bold", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: formatINR(total) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => open({
          packageId: pkg.id,
          packageName: pkg.title,
          source: "package_page"
        }), className: "btn-primary mt-5 w-full", children: "Enquire Now" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: waLink(`Hi TrailBuzz! I'm interested in ${pkg.title}. Please share more details.`), target: "_blank", rel: "noopener noreferrer", className: "mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 font-semibold text-white", children: "Chat on WhatsApp" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-center text-xs text-muted-foreground", children: "No charges yet • Confirmation within 24hrs" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 rounded-2xl bg-sand/50 p-4 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: "Need Help?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: waLink(), className: "mt-2 flex items-center gap-2 text-muted-foreground hover:text-primary", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 14 }),
            " ",
            BRAND.whatsappDisplay
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `mailto:${BRAND.email}`, className: "mt-1 flex items-center gap-2 text-muted-foreground hover:text-primary", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 14 }),
            " ",
            BRAND.email
          ] })
        ] })
      ] }) })
    ] })
  ] }) });
}
function Row({
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: value })
  ] });
}
export {
  PackageDetail as component
};
