import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { f as formatINR } from "./format-Bt_1lFKG.mjs";
import { u as useEnquiry } from "./router-C9n90t1R.mjs";
import { j as Calendar, U as Users, c as MapPin } from "../_libs/lucide-react.mjs";
const FALLBACK = "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80";
function PackageCard({ pkg }) {
  const { open } = useEnquiry();
  const badge = pkg.badge || (pkg.is_best_seller ? "Best Seller" : null);
  const isBestSeller = pkg.is_best_seller || badge === "Best Seller";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-hover flex flex-col overflow-hidden rounded-3xl bg-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-[220px] overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: pkg.cover_image || FALLBACK,
          alt: pkg.title,
          loading: "lazy",
          className: "h-full w-full object-cover transition-transform duration-500 hover:scale-110"
        }
      ),
      badge && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: `absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold text-white ${isBestSeller ? "bg-accent" : "bg-teal"}`,
          children: badge
        }
      ),
      pkg.category && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute right-4 top-4 rounded-full bg-charcoal/70 px-3 py-1 text-xs font-medium text-white backdrop-blur", children: pkg.category })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 flex-col p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-lg leading-snug text-foreground", children: pkg.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground", children: [
        pkg.duration_days != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 14 }),
          " ",
          pkg.duration_days,
          "D/",
          pkg.duration_nights ?? Math.max(0, pkg.duration_days - 1),
          "N"
        ] }),
        pkg.max_group_size != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 14 }),
          " Up to ",
          pkg.max_group_size
        ] }),
        pkg.difficulty && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 14 }),
          " ",
          pkg.difficulty
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Starting from" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl font-bold text-primary", children: formatINR(pkg.price_per_person) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mb-0.5 text-xs text-muted-foreground", children: "/person" }),
          pkg.original_price != null && pkg.original_price > (pkg.price_per_person ?? 0) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mb-0.5 text-xs text-muted-foreground line-through", children: formatINR(pkg.original_price) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex gap-2 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/packages/$slug",
            params: { slug: pkg.slug },
            className: "flex-1 rounded-full border-2 border-teal py-2 text-center text-sm font-semibold text-teal transition-colors hover:bg-teal hover:text-white",
            children: "View Details"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: () => open({ packageId: pkg.id, packageName: pkg.title, source: "package_card" }),
            className: "btn-primary flex-1 text-sm",
            children: "Enquire Now"
          }
        )
      ] })
    ] })
  ] });
}
export {
  PackageCard as P
};
