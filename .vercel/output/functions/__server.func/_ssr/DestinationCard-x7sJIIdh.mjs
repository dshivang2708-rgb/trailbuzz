import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { A as ArrowRight } from "../_libs/lucide-react.mjs";
const FALLBACK = "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?w=800&q=80";
function DestinationCard({ dest }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: "/destinations/$slug",
      params: { slug: dest.slug },
      className: "card-hover group relative block h-[340px] overflow-hidden rounded-3xl",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: dest.cover_image || FALLBACK,
            alt: dest.name,
            loading: "lazy",
            className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent" }),
        dest.state && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-4 top-4 rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur", children: dest.state }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-0 bottom-0 p-5 text-white", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-2xl", children: dest.name }),
          dest.short_description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 line-clamp-2 text-sm text-white/80", children: dest.short_description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent", children: [
            "Explore ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16, className: "transition-transform group-hover:translate-x-1" })
          ] })
        ] })
      ]
    }
  );
}
export {
  DestinationCard as D
};
