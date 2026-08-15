import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { B as BRAND, w as waLink, s as submitEnquiry, p as packagesQuery } from "./router-C9n90t1R.mjs";
import { b as Mail, d as MessageCircle, c as MapPin, C as Clock, L as LoaderCircle, S as Send } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "stream";
import "crypto";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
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
function Contact() {
  const {
    data: packages
  } = useQuery(packagesQuery);
  const [submitting, setSubmitting] = reactExports.useState(false);
  async function handle(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    if (!name || !email) {
      toast.error("Name and email are required.");
      return;
    }
    setSubmitting(true);
    try {
      const pkgId = String(fd.get("package_id") || "");
      const pkg = packages?.find((p) => p.id === pkgId);
      await submitEnquiry({
        name,
        email,
        phone: String(fd.get("phone") || ""),
        travel_date: String(fd.get("travel_date") || "") || null,
        num_travelers: Number(fd.get("num_travelers")) || null,
        message: String(fd.get("message") || ""),
        package_id: pkgId || null,
        package_name: pkg?.title ?? null,
        source: "contact_page"
      });
      toast.success("Thank you! We'll reach out within 24 hours.");
      e.target.reset();
    } catch {
      toast.error("Something went wrong. Please try WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-serif text-4xl", children: [
      "Let's Plan Your ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "heading-accent", children: "Journey" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-muted-foreground", children: "Tell us your dream trip and our experts will craft it for you." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 grid gap-8 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { icon: Mail, title: "Email", value: BRAND.email, href: `mailto:${BRAND.email}` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { icon: MessageCircle, title: "WhatsApp", value: BRAND.whatsappDisplay, href: waLink() }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { icon: MapPin, title: "We Operate In", value: BRAND.location }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { icon: Clock, title: "Office Hours", value: "Mon–Sat, 9:00 AM – 7:00 PM IST" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: waLink(), target: "_blank", rel: "noopener noreferrer", className: "flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] py-4 font-semibold text-white", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 20 }),
          " Quick Connect on WhatsApp"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handle, className: "rounded-3xl bg-card p-6 shadow-card sm:p-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 sm:grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { name: "name", label: "Full Name *", required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { name: "email", label: "Email *", type: "email", required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { name: "phone", label: "Phone *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-sm font-medium", children: "Interested Package" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { name: "package_id", className: "w-full rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "General Enquiry" }),
              (packages ?? []).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: p.id, children: p.title }, p.id))
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { name: "travel_date", label: "Travel Date", type: "date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { name: "num_travelers", label: "No. of Travelers", type: "number" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-sm font-medium", children: "Message" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { name: "message", rows: 4, className: "w-full rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "submit", disabled: submitting, className: "btn-primary mt-4 w-full bg-[#8f4e00]", children: [
          submitting ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "animate-spin", size: 18 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 18 }),
          submitting ? "Sending…" : "Send Enquiry"
        ] })
      ] })
    ] })
  ] }) });
}
function InfoCard({
  icon: Icon,
  title,
  value,
  href
}) {
  const inner = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 rounded-2xl bg-card p-5 shadow-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 20 }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: value })
    ] })
  ] });
  return href ? /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href, target: "_blank", rel: "noopener noreferrer", className: "block", children: inner }) : inner;
}
function Field({
  name,
  label,
  type = "text",
  required
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-sm font-medium", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { name, type, required, className: "w-full rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary" })
  ] });
}
export {
  Contact as component
};
