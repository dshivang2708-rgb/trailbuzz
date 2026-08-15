import { b as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider, q as queryOptions } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, O as Outlet, H as HeadContent, S as Scripts, b as createFileRoute, l as lazyRouteComponent, d as useRouterState } from "../_libs/tanstack__react-router.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { T as Toaster, t as toast } from "../_libs/sonner.mjs";
import { s as supabase } from "./client-BHmQHd0X.mjs";
import { X, L as LoaderCircle, S as Send, M as Menu, I as Instagram, F as Facebook, a as Lock, b as Mail, P as Phone, c as MapPin, d as MessageCircle } from "../_libs/lucide-react.mjs";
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
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
const appCss = "/assets/styles-nBeSuty9.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
const destinationsQuery = queryOptions({
  queryKey: ["destinations"],
  queryFn: async () => {
    const { data, error } = await supabase.from("destinations").select("*").eq("status", "active").order("created_at", { ascending: true });
    if (error) throw error;
    return data ?? [];
  }
});
const featuredDestinationsQuery = queryOptions({
  queryKey: ["destinations", "featured"],
  queryFn: async () => {
    const { data, error } = await supabase.from("destinations").select("*").eq("status", "active").eq("is_featured", true).limit(6);
    if (error) throw error;
    return data ?? [];
  }
});
function destinationBySlugQuery(slug) {
  return queryOptions({
    queryKey: ["destination", slug],
    queryFn: async () => {
      const { data, error } = await supabase.from("destinations").select("*").eq("slug", slug).maybeSingle();
      if (error) throw error;
      return data;
    }
  });
}
const packagesQuery = queryOptions({
  queryKey: ["packages"],
  queryFn: async () => {
    const { data, error } = await supabase.from("packages").select("*").eq("status", "active").order("created_at", { ascending: false });
    if (error) throw error;
    return data ?? [];
  }
});
const featuredPackagesQuery = queryOptions({
  queryKey: ["packages", "featured"],
  queryFn: async () => {
    const { data, error } = await supabase.from("packages").select("*").eq("status", "active").eq("is_featured", true).limit(4);
    if (error) throw error;
    return data ?? [];
  }
});
function packageBySlugQuery(slug) {
  return queryOptions({
    queryKey: ["package", slug],
    queryFn: async () => {
      const { data, error } = await supabase.from("packages").select("*").eq("slug", slug).maybeSingle();
      if (error) throw error;
      return data;
    }
  });
}
function packagesByDestinationQuery(destinationId) {
  return queryOptions({
    queryKey: ["packages", "destination", destinationId],
    queryFn: async () => {
      const { data, error } = await supabase.from("packages").select("*").eq("status", "active").eq("destination_id", destinationId);
      if (error) throw error;
      return data ?? [];
    }
  });
}
const blogsQuery = queryOptions({
  queryKey: ["blogs"],
  queryFn: async () => {
    const { data, error } = await supabase.from("blogs").select("*").eq("status", "published").order("published_at", { ascending: false });
    if (error) throw error;
    return data ?? [];
  }
});
function blogBySlugQuery(slug) {
  return queryOptions({
    queryKey: ["blog", slug],
    queryFn: async () => {
      const { data, error } = await supabase.from("blogs").select("*").eq("slug", slug).maybeSingle();
      if (error) throw error;
      return data;
    }
  });
}
async function submitEnquiry(input) {
  const { error } = await supabase.from("enquiries").insert({
    name: input.name,
    email: input.email,
    phone: input.phone || null,
    package_id: input.package_id || null,
    package_name: input.package_name || null,
    travel_date: input.travel_date || null,
    num_travelers: input.num_travelers || null,
    message: input.message || null,
    source: input.source || "website"
  });
  if (error) throw error;
}
function getSessionId() {
  if (typeof window === "undefined") return "";
  let id = sessionStorage.getItem("tb_session");
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem("tb_session", id);
  }
  return id;
}
function trackPageVisit(page) {
  if (typeof window === "undefined") return;
  void supabase.from("page_visits").insert({
    page,
    referrer: document.referrer || null,
    user_agent: navigator.userAgent,
    session_id: getSessionId()
  }).then(() => {
  });
}
const BRAND = {
  name: "TrailBuzz",
  tagline: "Vignettes of India",
  whatsappNumber: "919198476606",
  whatsappDisplay: "+91 9198476606",
  email: "dshivang1004@gmail.com",
  // No physical office yet — this describes the service area, not an address.
  location: "Serving Chandigarh, Delhi NCR & North India"
};
function waLink(text) {
  const msg = text ?? "Hi TrailBuzz! I'm interested in a travel package.";
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}
const PACKAGE_CATEGORIES = [
  "Adventure",
  "Heritage",
  "Wildlife",
  "Wellness",
  "Pilgrimage"
];
const DIFFICULTIES = ["Easy", "Moderate", "Challenging"];
const BLOG_CATEGORIES = [
  "Travel Tips",
  "Destination Guide",
  "Trek Report",
  "Food & Culture"
];
const REGIONS = [
  "North India",
  "Uttarakhand",
  "Himachal",
  "Rajasthan",
  "Kashmir",
  "UP/Bihar"
];
const ENQUIRY_STATUSES = ["new", "contacted", "converted", "closed"];
const Ctx = reactExports.createContext({ open: () => {
} });
function useEnquiry() {
  return reactExports.useContext(Ctx);
}
function EnquiryProvider({ children }) {
  const [isOpen, setIsOpen] = reactExports.useState(false);
  const [prefill, setPrefill] = reactExports.useState({});
  const [submitting, setSubmitting] = reactExports.useState(false);
  const [done, setDone] = reactExports.useState(false);
  const open = reactExports.useCallback((p) => {
    setPrefill(p ?? {});
    setDone(false);
    setIsOpen(true);
  }, []);
  const close = reactExports.useCallback(() => setIsOpen(false), []);
  async function handleSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    if (!name || !email) {
      toast.error("Please fill in your name and email.");
      return;
    }
    setSubmitting(true);
    try {
      await submitEnquiry({
        name,
        email,
        phone: String(fd.get("phone") || ""),
        travel_date: String(fd.get("travel_date") || "") || null,
        num_travelers: Number(fd.get("num_travelers")) || null,
        message: String(fd.get("message") || ""),
        package_id: prefill.packageId ?? null,
        package_name: prefill.packageName ?? null,
        source: prefill.source ?? "enquiry_modal"
      });
      setDone(true);
    } catch (err) {
      toast.error("Something went wrong. Please try WhatsApp instead.");
    } finally {
      setSubmitting(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Ctx.Provider, { value: { open }, children: [
    children,
    isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-[100] flex items-center justify-center p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0 bg-charcoal/70 backdrop-blur-sm",
          onClick: close
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 w-full max-w-lg rounded-3xl bg-card p-6 shadow-2xl sm:p-8 max-h-[92vh] overflow-y-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: close,
            className: "absolute right-4 top-4 rounded-full p-2 text-muted-foreground hover:bg-muted",
            "aria-label": "Close",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 20 })
          }
        ),
        done ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-8 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-3xl", children: "🎉" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-2xl", children: "We'll reach out within 24 hours!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-muted-foreground", children: "Thanks for your interest. Want a faster response?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: waLink(
                prefill.packageName ? `Hi TrailBuzz! I'm interested in ${prefill.packageName}. Please share more details.` : void 0
              ),
              target: "_blank",
              rel: "noopener noreferrer",
              className: "btn-primary mt-5",
              children: "WhatsApp us now →"
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-2xl", children: [
            "Plan your ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "heading-accent", children: "journey" })
          ] }),
          prefill.packageName && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-sm text-muted-foreground", children: [
            "Enquiring about: ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: prefill.packageName })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "mt-5 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { name: "name", label: "Full Name *", required: true }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { name: "email", label: "Email *", type: "email", required: true }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { name: "phone", label: "Phone" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { name: "travel_date", label: "Travel Date", type: "date" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { name: "num_travelers", label: "No. of Travelers", type: "number" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-sm font-medium", children: "Message" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "textarea",
                {
                  name: "message",
                  rows: 3,
                  className: "w-full rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary",
                  placeholder: "Tell us about your dream trip..."
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "submit", disabled: submitting, className: "btn-primary w-full", children: [
              submitting ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "animate-spin", size: 18 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 18 }),
              submitting ? "Sending..." : "Submit Enquiry"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground", children: [
              "Or WhatsApp us directly at ",
              BRAND.whatsappDisplay
            ] })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function Field({
  name,
  label,
  type = "text",
  required
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-sm font-medium", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        name,
        type,
        required,
        className: "w-full rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary"
      }
    )
  ] });
}
const NAV = [
  { to: "/", label: "Home" },
  { to: "/packages", label: "Packages" },
  { to: "/destinations", label: "Destinations" },
  { to: "/blogs", label: "Blogs" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" }
];
function Navbar() {
  const [scrolled, setScrolled] = reactExports.useState(false);
  const [mobileOpen, setMobileOpen] = reactExports.useState(false);
  const { open } = useEnquiry();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  reactExports.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "header",
    {
      className: `fixed inset-x-0 top-0 z-50 transition-all ${scrolled || pathname !== "/" ? "bg-card/95 shadow-md backdrop-blur" : "bg-transparent"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "/logo.png", alt: "TrailBuzz logo", width: 40, height: 40, className: "h-10 w-10" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "leading-tight", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `block font-serif text-xl font-bold ${scrolled || pathname !== "/" ? "text-primary" : "text-white"}`,
                  children: BRAND.name
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `block text-[10px] tracking-widest ${scrolled || pathname !== "/" ? "text-muted-foreground" : "text-white/80"}`,
                  children: BRAND.tagline.toUpperCase()
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden items-center gap-7 lg:flex", children: NAV.map((n) => {
            const active = n.to === "/" ? pathname === "/" : pathname.startsWith(n.to);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: n.to,
                className: `relative text-sm font-medium transition-colors ${scrolled || pathname !== "/" ? active ? "text-primary" : "text-foreground hover:text-primary" : active ? "text-white" : "text-white/85 hover:text-white"}`,
                children: [
                  n.label,
                  active && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -bottom-1.5 left-0 h-0.5 w-full rounded-full bg-primary" })
                ]
              },
              n.to
            );
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => open({ source: "navbar" }),
                className: "btn-primary hidden text-sm sm:inline-flex",
                children: "Enquire Now"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                className: `p-2 lg:hidden ${scrolled || pathname !== "/" ? "text-foreground" : "text-white"}`,
                onClick: () => setMobileOpen((v) => !v),
                "aria-label": "Menu",
                children: mobileOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, {})
              }
            )
          ] })
        ] }),
        mobileOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border bg-card px-4 py-4 lg:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
          NAV.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: n.to,
              className: "rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted",
              children: n.label
            },
            n.to
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: () => open({ source: "navbar" }),
              className: "btn-primary mt-2",
              children: "Enquire Now"
            }
          )
        ] }) })
      ]
    }
  );
}
function Footer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "bg-charcoal text-white/80", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "/logo.png", alt: "TrailBuzz", width: 40, height: 40, className: "h-10 w-10" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-serif text-xl font-bold text-primary", children: BRAND.name })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 text-sm leading-relaxed", children: [
          BRAND.tagline,
          ". Curating transformative North India travel and trekking experiences for the discerning explorer."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", className: "rounded-full bg-white/10 p-2 hover:bg-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { size: 18 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", className: "rounded-full bg-white/10 p-2 hover:bg-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facebook, { size: 18 }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "mb-4 font-serif text-lg text-white", children: "Explore" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/packages", className: "hover:text-primary", children: "Packages" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/destinations", className: "hover:text-primary", children: "Destinations" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blogs", className: "hover:text-primary", children: "Blogs" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/about", className: "hover:text-primary", children: "About Us" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/admin/login", className: "inline-flex items-center gap-1 hover:text-primary", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 13 }),
            " Admin"
          ] }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "mb-4 font-serif text-lg text-white", children: "Categories" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Adventure & Trekking" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Heritage Tours" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Wellness Retreats" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Pilgrimage Journeys" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "mb-4 font-serif text-lg text-white", children: "Get in Touch" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 16, className: "text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `mailto:${BRAND.email}`, className: "hover:text-primary", children: BRAND.email })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 16, className: "text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: waLink(), target: "_blank", rel: "noopener noreferrer", className: "hover:text-primary", children: BRAND.whatsappDisplay })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 16, className: "text-primary" }),
            BRAND.location
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col items-center gap-2 border-t border-white/10 py-5 text-center text-xs text-white/50 sm:flex-row sm:justify-center sm:gap-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " ",
      BRAND.name,
      " — ",
      BRAND.tagline,
      ". All rights reserved."
    ] }) })
  ] });
}
function WhatsAppButton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "a",
    {
      href: waLink(),
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": "Chat on WhatsApp",
      className: "wa-pulse fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 28 })
    }
  );
}
function SiteChrome({ children }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isAdmin = pathname.startsWith("/admin");
  reactExports.useEffect(() => {
    trackPageVisit(pathname);
  }, [pathname]);
  if (isAdmin) return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Navbar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "min-h-screen", children }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(WhatsAppButton, {})
  ] });
}
const SITE_NAME = "TrailBuzz";
const SITE_URL = "https://trailbuzz.in";
const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;
const DEPARTURE_CITIES = [
  "Chandigarh",
  "Mohali",
  "Zirakpur",
  "Panchkula",
  "Haridwar",
  "Gurgaon",
  "Noida",
  "Delhi",
  "New Delhi",
  "Delhi NCR"
];
const DESTINATION_REGIONS = [
  "Himachal Pradesh",
  "Uttarakhand",
  "Rajasthan",
  "Amritsar",
  "Vrindavan",
  "Mathura",
  "Varanasi",
  "Ayodhya"
];
const DEPARTURE_CITIES_TEXT = "Chandigarh, Mohali, Zirakpur, Panchkula, Haridwar, Gurgaon, Noida and Delhi NCR";
const DESTINATIONS_TEXT = "Himachal Pradesh, Uttarakhand, Rajasthan, Amritsar, Vrindavan, Mathura, Varanasi and Ayodhya";
const DEFAULT_TITLE = "TrailBuzz — Vignettes of India | North India Tour & Trek Packages";
const DEFAULT_DESCRIPTION = `TrailBuzz plans North India tours and treks departing from ${DEPARTURE_CITIES_TEXT} — to ${DESTINATIONS_TEXT}. Discover curated packages, destinations and travel stories.`;
const DEFAULT_KEYWORDS = [
  "TrailBuzz",
  "North India tour packages",
  "Himachal tour package from Chandigarh",
  "Uttarakhand tour package from Delhi",
  "Rajasthan tour package from Gurgaon",
  "Amritsar tour package",
  "Vrindavan Mathura tour package",
  "Varanasi Ayodhya tour package",
  "tour package from Mohali",
  "tour package from Zirakpur",
  "tour package from Panchkula",
  "tour package from Haridwar",
  "tour package from Noida",
  "tour package from Delhi NCR",
  "trekking packages North India"
].join(", ");
function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: SITE_NAME,
    alternateName: "TrailBuzz — Vignettes of India",
    url: SITE_URL,
    logo: DEFAULT_IMAGE,
    image: DEFAULT_IMAGE,
    description: DEFAULT_DESCRIPTION,
    areaServed: DEPARTURE_CITIES.map((city) => ({ "@type": "City", name: city })),
    makesOffer: DESTINATION_REGIONS.map((place) => ({
      "@type": "Offer",
      itemOffered: { "@type": "TouristTrip", name: `${place} tour package` }
    }))
  };
}
function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL
  };
}
function canonical(path) {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$g = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: DEFAULT_TITLE },
      { name: "description", content: DEFAULT_DESCRIPTION },
      { name: "keywords", content: DEFAULT_KEYWORDS },
      { name: "author", content: SITE_NAME },
      { name: "robots", content: "index, follow" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:title", content: DEFAULT_TITLE },
      { property: "og:description", content: DEFAULT_DESCRIPTION },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: DEFAULT_IMAGE },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: DEFAULT_TITLE },
      { name: "twitter:description", content: DEFAULT_DESCRIPTION },
      { name: "twitter:image", content: DEFAULT_IMAGE }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/logo.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
      }
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(organizationJsonLd()) },
      { type: "application/ld+json", children: JSON.stringify(websiteJsonLd()) }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$g.useRouteContext();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(QueryClientProvider, { client: queryClient, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(EnquiryProvider, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SiteChrome, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, { position: "top-center", richColors: true })
  ] });
}
const $$splitComponentImporter$f = () => import("./contact-c_KqtgNn.mjs");
const Route$f = createFileRoute("/contact")({
  head: () => ({
    meta: [{
      title: "Contact TrailBuzz — Plan Your Journey"
    }, {
      name: "description",
      content: "Book a North India tour package with TrailBuzz — trips depart from Chandigarh, Mohali, Zirakpur, Panchkula, Haridwar, Gurgaon, Noida and Delhi NCR to Himachal, Uttarakhand, Rajasthan, Amritsar, Vrindavan, Mathura, Varanasi and Ayodhya."
    }],
    links: [{
      rel: "canonical",
      href: canonical("/contact")
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$f, "component")
});
const $$splitComponentImporter$e = () => import("./admin-BFsOu0JM.mjs");
const Route$e = createFileRoute("/admin")({
  component: lazyRouteComponent($$splitComponentImporter$e, "component")
});
const $$splitComponentImporter$d = () => import("./about-Cun3SKAD.mjs");
const Route$d = createFileRoute("/about")({
  head: () => ({
    meta: [{
      title: "About TrailBuzz — Vignettes of India"
    }, {
      name: "description",
      content: "TrailBuzz plans North India tours from Chandigarh, Mohali, Zirakpur, Panchkula, Haridwar, Gurgaon, Noida and Delhi NCR to Himachal, Uttarakhand, Rajasthan, Amritsar, Vrindavan, Mathura, Varanasi and Ayodhya."
    }],
    links: [{
      rel: "canonical",
      href: canonical("/about")
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$d, "component")
});
const $$splitComponentImporter$c = () => import("./index-Bw757CGb.mjs");
const Route$c = createFileRoute("/")({
  head: () => ({
    links: [{
      rel: "canonical",
      href: canonical("/")
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$c, "component")
});
const $$splitComponentImporter$b = () => import("./packages.index-DtAhwrcT.mjs");
const Route$b = createFileRoute("/packages/")({
  head: () => ({
    meta: [{
      title: "Tour Packages from Chandigarh & Delhi NCR | TrailBuzz"
    }, {
      name: "description",
      content: "Curated tour and trek packages departing from Chandigarh, Mohali, Zirakpur, Panchkula, Haridwar, Gurgaon, Noida and Delhi NCR to Himachal, Uttarakhand, Rajasthan, Amritsar, Vrindavan, Mathura, Varanasi and Ayodhya."
    }],
    links: [{
      rel: "canonical",
      href: canonical("/packages")
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$b, "component")
});
const $$splitComponentImporter$a = () => import("./destinations.index-Do-vur8a.mjs");
const Route$a = createFileRoute("/destinations/")({
  head: () => ({
    meta: [{
      title: "Destinations — Himachal, Uttarakhand, Rajasthan & More | TrailBuzz"
    }, {
      name: "description",
      content: "Explore TrailBuzz destinations across Himachal Pradesh, Uttarakhand, Rajasthan, Amritsar, Vrindavan, Mathura, Varanasi and Ayodhya — with tours departing from Chandigarh, Delhi NCR and North India."
    }],
    links: [{
      rel: "canonical",
      href: canonical("/destinations")
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$a, "component")
});
const $$splitComponentImporter$9 = () => import("./blogs.index-DUAcMYba.mjs");
const Route$9 = createFileRoute("/blogs/")({
  head: () => ({
    meta: [{
      title: "Travel Blog — Stories from the Trail | TrailBuzz"
    }, {
      name: "description",
      content: "Travel tips, itineraries and trek reports for trips from Chandigarh, Delhi NCR and North India to Himachal, Uttarakhand, Rajasthan, Amritsar, Vrindavan, Mathura, Varanasi and Ayodhya."
    }],
    links: [{
      rel: "canonical",
      href: canonical("/blogs")
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
const $$splitComponentImporter$8 = () => import("./admin.index-YUdVlkIn.mjs");
const Route$8 = createFileRoute("/admin/")({
  head: () => ({
    meta: [{
      title: "Dashboard — TrailBuzz Admin"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./packages._slug-C5LkwyC-.mjs");
const Route$7 = createFileRoute("/packages/$slug")({
  loader: async ({
    params,
    context
  }) => {
    const pkg = await context.queryClient.ensureQueryData(packageBySlugQuery(params.slug));
    return {
      pkg
    };
  },
  head: ({
    loaderData,
    params
  }) => {
    const pkg = loaderData?.pkg;
    if (!pkg) {
      return {
        meta: [{
          title: `Package — ${SITE_NAME}`
        }]
      };
    }
    const nights = pkg.duration_nights ?? void 0;
    const days = pkg.duration_days ?? void 0;
    const duration = days ? `${days}D${nights ? `/${nights}N` : ""}` : "";
    const title = `${pkg.title}${duration ? ` (${duration})` : ""} — Book from Chandigarh & Delhi NCR | ${SITE_NAME}`;
    const description = pkg.short_description || pkg.description || `${pkg.title} — a curated North India trip by ${SITE_NAME}, departing from Chandigarh, Mohali, Zirakpur, Panchkula, Gurgaon, Noida and Delhi NCR.`;
    return {
      meta: [{
        title
      }, {
        name: "description",
        content: description
      }, {
        property: "og:title",
        content: title
      }, {
        property: "og:description",
        content: description
      }, ...pkg.cover_image ? [{
        property: "og:image",
        content: pkg.cover_image
      }] : []],
      links: [{
        rel: "canonical",
        href: canonical(`/packages/${params.slug}`)
      }],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          name: pkg.title,
          description,
          image: pkg.cover_image || void 0,
          provider: {
            "@type": "TravelAgency",
            name: SITE_NAME
          },
          offers: pkg.price_per_person ? {
            "@type": "Offer",
            price: pkg.price_per_person,
            priceCurrency: "INR",
            availability: "https://schema.org/InStock"
          } : void 0
        })
      }]
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./destinations._slug-BbeAHu0l.mjs");
const Route$6 = createFileRoute("/destinations/$slug")({
  loader: async ({
    params,
    context
  }) => {
    const dest = await context.queryClient.ensureQueryData(destinationBySlugQuery(params.slug));
    return {
      dest
    };
  },
  head: ({
    loaderData,
    params
  }) => {
    const dest = loaderData?.dest;
    if (!dest) {
      return {
        meta: [{
          title: `Destination — ${SITE_NAME}`
        }]
      };
    }
    const title = `${dest.name} Tour Package from Chandigarh & Delhi NCR | ${SITE_NAME}`;
    const description = dest.short_description || dest.description || `Plan a trip to ${dest.name} with ${SITE_NAME} — tours depart from Chandigarh, Mohali, Zirakpur, Panchkula, Gurgaon, Noida and Delhi NCR.`;
    return {
      meta: [{
        title
      }, {
        name: "description",
        content: description
      }, {
        property: "og:title",
        content: title
      }, {
        property: "og:description",
        content: description
      }, ...dest.cover_image ? [{
        property: "og:image",
        content: dest.cover_image
      }] : []],
      links: [{
        rel: "canonical",
        href: canonical(`/destinations/${params.slug}`)
      }],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TouristDestination",
          name: dest.name,
          description,
          image: dest.cover_image || void 0,
          containedInPlace: dest.state ? {
            "@type": "AdministrativeArea",
            name: dest.state
          } : void 0
        })
      }]
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./blogs._slug-DD6Cgv7i.mjs");
const Route$5 = createFileRoute("/blogs/$slug")({
  loader: async ({
    params,
    context
  }) => {
    const blog = await context.queryClient.ensureQueryData(blogBySlugQuery(params.slug));
    return {
      blog
    };
  },
  head: ({
    loaderData,
    params
  }) => {
    const blog = loaderData?.blog;
    if (!blog) {
      return {
        meta: [{
          title: `Story — ${SITE_NAME}`
        }]
      };
    }
    const title = `${blog.title} | ${SITE_NAME} Travel Blog`;
    const description = blog.excerpt || `${blog.title} — a travel story from ${SITE_NAME}.`;
    return {
      meta: [{
        title
      }, {
        name: "description",
        content: description
      }, {
        property: "og:title",
        content: title
      }, {
        property: "og:description",
        content: description
      }, {
        property: "og:type",
        content: "article"
      }, ...blog.cover_image ? [{
        property: "og:image",
        content: blog.cover_image
      }] : []],
      links: [{
        rel: "canonical",
        href: canonical(`/blogs/${params.slug}`)
      }],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: blog.title,
          description,
          image: blog.cover_image || void 0,
          author: blog.author ? {
            "@type": "Person",
            name: blog.author
          } : void 0,
          datePublished: blog.published_at || void 0,
          publisher: {
            "@type": "Organization",
            name: SITE_NAME
          }
        })
      }]
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./admin.packages-Cv6b2mCi.mjs");
const Route$4 = createFileRoute("/admin/packages")({
  head: () => ({
    meta: [{
      title: "Packages — TrailBuzz Admin"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./admin.login-olJVkRqP.mjs");
const Route$3 = createFileRoute("/admin/login")({
  head: () => ({
    meta: [{
      title: "Admin Login — TrailBuzz"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./admin.enquiries-B9WFPj5J.mjs");
const Route$2 = createFileRoute("/admin/enquiries")({
  head: () => ({
    meta: [{
      title: "Enquiries — TrailBuzz Admin"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./admin.destinations-D--Tz24T.mjs");
const Route$1 = createFileRoute("/admin/destinations")({
  head: () => ({
    meta: [{
      title: "Destinations — TrailBuzz Admin"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./admin.blogs-JWg63GTz.mjs");
const Route = createFileRoute("/admin/blogs")({
  head: () => ({
    meta: [{
      title: "Blogs — TrailBuzz Admin"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const ContactRoute = Route$f.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$g
});
const AdminRoute = Route$e.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$g
});
const AboutRoute = Route$d.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$g
});
const IndexRoute = Route$c.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$g
});
const PackagesIndexRoute = Route$b.update({
  id: "/packages/",
  path: "/packages/",
  getParentRoute: () => Route$g
});
const DestinationsIndexRoute = Route$a.update({
  id: "/destinations/",
  path: "/destinations/",
  getParentRoute: () => Route$g
});
const BlogsIndexRoute = Route$9.update({
  id: "/blogs/",
  path: "/blogs/",
  getParentRoute: () => Route$g
});
const AdminIndexRoute = Route$8.update({
  id: "/",
  path: "/",
  getParentRoute: () => AdminRoute
});
const PackagesSlugRoute = Route$7.update({
  id: "/packages/$slug",
  path: "/packages/$slug",
  getParentRoute: () => Route$g
});
const DestinationsSlugRoute = Route$6.update({
  id: "/destinations/$slug",
  path: "/destinations/$slug",
  getParentRoute: () => Route$g
});
const BlogsSlugRoute = Route$5.update({
  id: "/blogs/$slug",
  path: "/blogs/$slug",
  getParentRoute: () => Route$g
});
const AdminPackagesRoute = Route$4.update({
  id: "/packages",
  path: "/packages",
  getParentRoute: () => AdminRoute
});
const AdminLoginRoute = Route$3.update({
  id: "/login",
  path: "/login",
  getParentRoute: () => AdminRoute
});
const AdminEnquiriesRoute = Route$2.update({
  id: "/enquiries",
  path: "/enquiries",
  getParentRoute: () => AdminRoute
});
const AdminDestinationsRoute = Route$1.update({
  id: "/destinations",
  path: "/destinations",
  getParentRoute: () => AdminRoute
});
const AdminBlogsRoute = Route.update({
  id: "/blogs",
  path: "/blogs",
  getParentRoute: () => AdminRoute
});
const AdminRouteChildren = {
  AdminBlogsRoute,
  AdminDestinationsRoute,
  AdminEnquiriesRoute,
  AdminLoginRoute,
  AdminPackagesRoute,
  AdminIndexRoute
};
const AdminRouteWithChildren = AdminRoute._addFileChildren(AdminRouteChildren);
const rootRouteChildren = {
  IndexRoute,
  AboutRoute,
  AdminRoute: AdminRouteWithChildren,
  ContactRoute,
  BlogsSlugRoute,
  DestinationsSlugRoute,
  PackagesSlugRoute,
  BlogsIndexRoute,
  DestinationsIndexRoute,
  PackagesIndexRoute
};
const routeTree = Route$g._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  BRAND as B,
  DIFFICULTIES as D,
  ENQUIRY_STATUSES as E,
  PACKAGE_CATEGORIES as P,
  REGIONS as R,
  featuredPackagesQuery as a,
  blogsQuery as b,
  BLOG_CATEGORIES as c,
  destinationsQuery as d,
  packageBySlugQuery as e,
  featuredDestinationsQuery as f,
  destinationBySlugQuery as g,
  packagesByDestinationQuery as h,
  blogBySlugQuery as i,
  packagesQuery as p,
  router as r,
  submitEnquiry as s,
  useEnquiry as u,
  waLink as w
};
