import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { f as useParams, L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { w as waLink, i as blogBySlugQuery, b as blogsQuery } from "./router-C9n90t1R.mjs";
import { B as BlogCard } from "./BlogCard-CRe_3L4D.mjs";
import { a as formatDate } from "./format-Bt_1lFKG.mjs";
import "../_libs/sonner.mjs";
import { C as Clock, u as Share2 } from "../_libs/lucide-react.mjs";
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
function BlogDetail() {
  const {
    slug
  } = useParams({
    from: "/blogs/$slug"
  });
  const {
    data: blog,
    isLoading
  } = useQuery(blogBySlugQuery(slug));
  const {
    data: all
  } = useQuery(blogsQuery);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-32 text-center text-muted-foreground", children: "Loading…" });
  if (!blog) return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-32 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Story not found." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blogs", className: "btn-primary mt-4", children: "All Stories" })
  ] });
  const related = (all ?? []).filter((b) => b.id !== blog.id).slice(0, 3);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "pt-20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-[260px] overflow-hidden md:h-[400px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: blog.cover_image || "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&q=80", alt: blog.title, className: "h-full w-full object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 mx-auto -mt-12 max-w-3xl px-6 md:-mt-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-3xl bg-card p-6 shadow-card md:p-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 text-sm text-muted-foreground", children: [
        blog.category && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white", children: blog.category }),
        blog.read_time_minutes != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 14 }),
          " ",
          blog.read_time_minutes,
          " min"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatDate(blog.published_at) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-4 font-serif text-3xl md:text-4xl", children: blog.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 text-sm text-muted-foreground", children: [
        "By ",
        blog.author
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "prose prose-stone mt-6 max-w-none text-foreground", dangerouslySetInnerHTML: {
        __html: blog.content || `<p>${blog.excerpt ?? ""}</p>`
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: waLink(`Check out this TrailBuzz story: ${blog.title}`), target: "_blank", rel: "noopener noreferrer", className: "mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { size: 16 }),
        " Share on WhatsApp"
      ] })
    ] }) }),
    related.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mb-6 font-serif text-2xl", children: [
        "Related ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "heading-accent", children: "Stories" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 md:grid-cols-3", children: related.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx(BlogCard, { blog: b }, b.id)) })
    ] })
  ] });
}
export {
  BlogDetail as component
};
