import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { u as useEnquiry, w as waLink, f as featuredDestinationsQuery, a as featuredPackagesQuery, b as blogsQuery } from "./router-C9n90t1R.mjs";
import { P as PackageCard } from "./PackageCard-C4ZxGSC5.mjs";
import { D as DestinationCard } from "./DestinationCard-x7sJIIdh.mjs";
import { B as BlogCard } from "./BlogCard-CRe_3L4D.mjs";
import { R as Reveal } from "./Reveal-C3W7eDqh.mjs";
import "../_libs/sonner.mjs";
import { A as ArrowRight, h as ArrowUpRight, e as ShieldCheck, f as Map, H as HeartHandshake, i as Star } from "../_libs/lucide-react.mjs";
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
const HERO = "https://res.cloudinary.com/def2pozjw/image/upload/f_auto,q_auto/hero_cgbhle";
function Home() {
  const {
    open
  } = useEnquiry();
  const destinations = useQuery(featuredDestinationsQuery);
  const packages = useQuery(featuredPackagesQuery);
  const blogs = useQuery(blogsQuery);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative flex min-h-screen items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: HERO, alt: "India travel", className: "absolute inset-0 h-full w-full object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: {
        background: "linear-gradient(135deg, rgba(45,45,45,0.85) 0%, rgba(45,45,45,0.5) 100%)"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 mx-auto w-full max-w-7xl px-6 pt-24", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white backdrop-blur", children: "✦ Discover India's Soul" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-6 max-w-3xl font-serif text-4xl leading-tight text-white sm:text-5xl md:text-6xl", children: [
          "Your Journey Through",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent italic", children: "India's" }),
          " Hidden Vignettes"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-xl text-base text-white/85 sm:text-lg", children: "From the snow-capped peaks of Himachal to the ancient ghats of Varanasi — TrailBuzz curates transformative North India experiences." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/packages", className: "btn-primary", children: [
            "Explore Packages ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 18 })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/destinations", className: "inline-flex items-center gap-2 rounded-full border-2 border-white/70 px-7 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-charcoal", children: "View Destinations" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-14 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/20 bg-white/10 backdrop-blur md:grid-cols-4", children: [["500+", "Happy Travelers"], ["50+", "Curated Packages"], ["20+", "Destinations"], ["4.9★", "Avg Rating"]].map(([v, l]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-5 text-center text-white", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-serif text-2xl font-bold", children: v }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-white/75", children: l })
        ] }, l)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => open({
        source: "hero"
      }), className: "glass absolute bottom-10 right-6 hidden h-28 w-28 flex-col items-center justify-center rounded-full text-center text-sm font-semibold text-white transition-transform hover:scale-105 lg:flex", children: [
        "Get Started",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { size: 20, className: "mt-1" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHead, { eyebrow: "WANDER WIDELY", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        "Explore India's ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "heading-accent", children: "Wonders" })
      ] }), action: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/destinations", className: "btn-outline-teal text-sm", children: "All Destinations" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "no-scrollbar -mx-6 flex gap-5 overflow-x-auto px-6 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:grid-cols-4", children: [
        (destinations.data ?? []).map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i * 60, className: "w-72 shrink-0 md:w-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DestinationCard, { dest: d }) }, d.id)),
        destinations.isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonRow, { tall: true }),
        !destinations.isLoading && (destinations.data ?? []).length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Empty, { text: "Featured destinations coming soon." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { muted: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHead, { eyebrow: "HANDPICKED FOR YOU", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        "Our Signature ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "heading-accent", children: "Journeys" })
      ] }), action: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/packages", className: "btn-outline-teal text-sm", children: "View All" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4", children: [
        (packages.data ?? []).map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i * 60, children: /* @__PURE__ */ jsxRuntimeExports.jsx(PackageCard, { pkg: p }) }, p.id)),
        packages.isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonRow, {}),
        !packages.isLoading && (packages.data ?? []).length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Empty, { text: "Signature packages coming soon." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid items-center gap-12 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Reveal, { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCm1MbKfx8h67CxGjBFAGo7hfntvoEtr6WlFO0OD3ujNBV1ldbRj29FpqBRdQ2_JLGys_4rX1rN4BDHbj5mRlWnPKqixl5KncjN0HWcwfNJ1EFBv4-hf2GO1A3y0Ie4U6k6ICLQXrleWPZUk-d06SiSPgtlnO143nGILjNcCsgCAplWBp5ubifcWlkoPC2mCnEvR5xZffiSXDFffrKSHDUSbHq5YsA4Uw3FGWZWzqL299T8n4y4WtG_y9_7A4ywS83Ok-o5z-72HiLk", alt: "Curated trails", loading: "lazy", className: "h-[550px] w-full rounded-3xl overflow-hidden" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute -bottom-6 -right-2 sm:right-6 rounded-2xl px-5 py-4 shadow-xl w-48", style: {
          background: "rgba(255, 248, 235, 0.45)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: "1px solid rgba(255, 255, 255, 0.6)"
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
              color: "#C6973F"
            }, className: "text-xxxs", children: "⚡" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-amber-800 text-[16px] font-semibold tracking-wide", children: "24/7 Support" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-serif text-sm font-semibold text-stone-800 leading-snug mb-1", children: '"Every detail was handled with grace.' }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[13px] text-stone-00 leading-snug", children: 'Truly the only way to see Bharat."' })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Reveal, { delay: 120, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold tracking-widest text-teal", children: "WHY CHOOSE US" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-3 font-serif text-3xl md:text-4xl", children: [
          "Travel that feels ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "heading-accent", children: "personal" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-muted-foreground", children: "We don't do cookie-cutter tours. Every TrailBuzz journey is hand-crafted by local experts who know the hidden corners, the best seasons, and the stories behind every trail." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 grid grid-cols-3 gap-4", children: [["500+", "Travelers"], ["50+", "Packages"], ["20+", "Destinations"]].map(([v, l]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-sand p-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-serif text-2xl font-bold text-primary", children: v }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: l })
        ] }, l)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 space-y-3", children: [[ShieldCheck, "Trusted local guides & safe itineraries"], [Map, "Off-beat routes beyond the tourist trail"], [HeartHandshake, "24/7 support before & during your trip"]].map(([Icon, t], i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: t })
        ] }, i)) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { muted: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHead, { eyebrow: "FROM OUR JOURNAL", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        "Stories from the ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "heading-accent", children: "Trail" })
      ] }), action: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blogs", className: "btn-outline-teal text-sm", children: "Read Blog" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 md:grid-cols-3", children: [
        (blogs.data ?? []).slice(0, 3).map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i * 60, children: /* @__PURE__ */ jsxRuntimeExports.jsx(BlogCard, { blog: b }) }, b.id)),
        blogs.isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonRow, {}),
        !blogs.isLoading && (blogs.data ?? []).length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Empty, { text: "Travel stories coming soon." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-charcoal py-20 text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-center font-serif text-3xl md:text-4xl", children: [
        "What Our ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "heading-accent", children: "Travelers" }),
        " Say"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 grid gap-6 md:grid-cols-3", children: [["Aarav & Meera", "Kashmir Paradise", "The most seamless trip we've ever taken. Every detail was handled — we just had to soak in the views."], ["Priya Nair", "Rishikesh Retreat", "TrailBuzz found us a riverside stay no website lists. Truly off the beaten path."], ["Rohit Sharma", "Manali Adventure", "Our guide felt like a friend. The trek was challenging and unforgettable."]].map(([name, trip, quote]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Reveal, { className: "rounded-3xl bg-white/5 p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 text-accent", children: Array.from({
          length: 5
        }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 16, fill: "currentColor" }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 text-sm text-white/85", children: [
          '"',
          quote,
          '"'
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-white/60", children: trip })
        ] })
      ] }, name)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-6 md:px-8 md:py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative py-24 px-6 overflow-hidden rounded-[2.5rem]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 bg-[#2a2a2a] rounded-[2.5rem]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBpV9noBiunRaT2E-k4oIGdv4BndphrGwWDACT0OlVxSxt9mYbZ6XIzFN3dad6nLde63NbmmMh0UVj9yuKse0cZojjENg3sSQE0oBL3h645zQscD_OmO2vEwdFM-_rDiu2OFytfMgkUdDpE1g4q7VFK93_fepiI4dnrfj4ViBaEqVkm81tHP2OnpBhsv1ZaWnUQBThKg0CQBHq3wyvouFtc4Wor5MdiQB_wewpKJdq9G_Eh75fsN2Z1X6ymIDCIZXFKJKFK3KkCNvJq", alt: "", className: "absolute inset-0 w-full h-full object-cover opacity-60" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/30" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-3xl mx-auto text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-4xl md:text-5xl font-bold text-white leading-tight mb-6", children: "Ready for a journey beyond imagination?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-300 text-base md:text-lg mb-12", children: "Consult with our luxury specialists to craft your bespoke Indian odyssey." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: waLink(), target: "_blank", rel: "noopener noreferrer", className: "w-64 py-4 rounded-lg font-semibold text-white text-base tracking-wide text-center transition-all hover:opacity-90 active:scale-95", style: {
            backgroundColor: "#B8710A"
          }, children: "Enquire Now" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "w-64 py-4 rounded-lg font-semibold text-white text-base tracking-wide text-center border border-gray-500 bg-transparent hover:bg-white/10 transition-all active:scale-95", children: "Download Brochure" })
        ] })
      ] })
    ] }) })
  ] });
}
function Section({
  children,
  muted
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: muted ? "bg-sand/40 py-16 md:py-20" : "py-16 md:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl px-6", children }) });
}
function SectionHead({
  eyebrow,
  title,
  action
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10 flex flex-wrap items-end justify-between gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold tracking-widest text-teal", children: eyebrow }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-2 font-serif text-3xl md:text-4xl", children: title })
    ] }),
    action
  ] });
}
function SkeletonRow({
  tall
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: Array.from({
    length: 4
  }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `animate-pulse rounded-3xl bg-muted ${tall ? "h-[340px]" : "h-[360px]"}` }, i)) });
}
function Empty({
  text
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-full rounded-3xl border border-dashed border-border py-12 text-center text-muted-foreground", children: text });
}
export {
  Home as component
};
