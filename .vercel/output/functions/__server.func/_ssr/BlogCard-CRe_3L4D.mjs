import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { a as formatDate } from "./format-Bt_1lFKG.mjs";
import { C as Clock, A as ArrowRight } from "../_libs/lucide-react.mjs";
const FALLBACK = "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80";
const CATEGORY_COLORS = {
  "Travel Tips": "bg-teal text-white",
  "Destination Guide": "bg-primary text-white",
  "Trek Report": "bg-accent text-charcoal",
  "Food & Culture": "bg-charcoal text-white"
};
function BlogCard({ blog }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: "/blogs/$slug",
      params: { slug: blog.slug },
      className: "card-hover group flex flex-col overflow-hidden rounded-3xl bg-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-48 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: blog.cover_image || FALLBACK,
            alt: blog.title,
            loading: "lazy",
            className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 flex-col p-5", children: [
          blog.category && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `mb-3 inline-block w-fit rounded-full px-3 py-1 text-xs font-semibold ${CATEGORY_COLORS[blog.category] || "bg-muted text-foreground"}`,
              children: blog.category
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-lg leading-snug", children: blog.title }),
          blog.excerpt && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 line-clamp-2 text-sm text-muted-foreground", children: blog.excerpt }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center justify-between pt-2 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatDate(blog.published_at) }),
            blog.read_time_minutes != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 13 }),
              " ",
              blog.read_time_minutes,
              " min"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary", children: [
            "Read More ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 15, className: "transition-transform group-hover:translate-x-1" })
          ] })
        ] })
      ]
    }
  );
}
export {
  BlogCard as B
};
