import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { c as BLOG_CATEGORIES, b as blogsQuery } from "./router-C9n90t1R.mjs";
import { B as BlogCard } from "./BlogCard-CRe_3L4D.mjs";
import { P as PageHero } from "./PageHero-Cklv31W8.mjs";
import { R as Reveal } from "./Reveal-C3W7eDqh.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { a as formatDate } from "./format-Bt_1lFKG.mjs";
import "../_libs/sonner.mjs";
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
import "../_libs/lucide-react.mjs";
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
function Blogs() {
  const {
    data,
    isLoading
  } = useQuery(blogsQuery);
  const [cat, setCat] = reactExports.useState("All");
  const filtered = reactExports.useMemo(() => {
    let r = data ?? [];
    if (cat !== "All") r = r.filter((b) => b.category === cat);
    return r;
  }, [data, cat]);
  const featured = filtered.find((b) => b.is_featured) ?? filtered[0];
  const rest = filtered.filter((b) => b.id !== featured?.id);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHero, { title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      "Stories from the ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent italic", children: "Trail" })
    ] }), subtitle: "Guides, tips and tales to fuel your next North India adventure.", image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=80" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 py-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-8 flex flex-wrap gap-2", children: ["All", ...BLOG_CATEGORIES].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setCat(c), className: `rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${cat === c ? "bg-primary text-white" : "bg-muted hover:bg-secondary"}`, children: c }, c)) }),
      isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-64 animate-pulse rounded-3xl bg-muted" }),
      featured && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/blogs/$slug", params: {
        slug: featured.slug
      }, className: "card-hover mb-10 grid overflow-hidden rounded-3xl bg-card md:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: featured.cover_image || "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=900&q=80", alt: featured.title, className: "h-64 w-full object-cover md:h-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col justify-center p-8", children: [
          featured.category && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-fit rounded-full bg-accent px-3 py-1 text-xs font-semibold text-charcoal", children: featured.category }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-3 font-serif text-2xl md:text-3xl", children: featured.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-muted-foreground", children: featured.excerpt }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mt-4 text-sm text-muted-foreground", children: [
            featured.author,
            " • ",
            formatDate(featured.published_at)
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 md:grid-cols-3", children: rest.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i * 40, children: /* @__PURE__ */ jsxRuntimeExports.jsx(BlogCard, { blog: b }) }, b.id)) }),
      !isLoading && filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-3xl border border-dashed py-16 text-center text-muted-foreground", children: "No stories yet." })
    ] })
  ] });
}
export {
  Blogs as component
};
