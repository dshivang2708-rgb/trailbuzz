import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { A as AdminCrud } from "./AdminCrud-3FYkFkZJ.mjs";
import { c as BLOG_CATEGORIES } from "./router-C9n90t1R.mjs";
import "../_libs/seroval.mjs";
import "../_libs/sonner.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__query-core.mjs";
import "./admin.functions-DUEvOrj-.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "stream";
import "crypto";
import "../_libs/isbot.mjs";
import "./server-Co6EBl3T.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "../_libs/zod.mjs";
import "./AdminShell-CBCXZpgX.mjs";
import "../_libs/lucide-react.mjs";
import "./format-Bt_1lFKG.mjs";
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
const fields = [{
  name: "title",
  label: "Title",
  type: "text"
}, {
  name: "slug",
  label: "Slug",
  type: "text"
}, {
  name: "category",
  label: "Category",
  type: "select",
  options: BLOG_CATEGORIES
}, {
  name: "author",
  label: "Author",
  type: "text"
}, {
  name: "read_time_minutes",
  label: "Read Time (min)",
  type: "number"
}, {
  name: "cover_image",
  label: "Cover Image URL",
  type: "text",
  full: true
}, {
  name: "excerpt",
  label: "Excerpt",
  type: "textarea"
}, {
  name: "content",
  label: "Content",
  type: "textarea"
}, {
  name: "tags",
  label: "Tags (comma separated)",
  type: "tags"
}, {
  name: "is_featured",
  label: "Featured",
  type: "boolean"
}, {
  name: "status",
  label: "Status",
  type: "select",
  options: ["published", "draft"]
}];
function BlogsAdmin() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminCrud, { table: "blogs", title: "Blogs", fields, columns: [{
    key: "title",
    label: "Title"
  }, {
    key: "category",
    label: "Category"
  }, {
    key: "author",
    label: "Author"
  }, {
    key: "status",
    label: "Status"
  }, {
    key: "is_featured",
    label: "Featured",
    render: (r) => r.is_featured ? "★" : "—"
  }] });
}
export {
  BlogsAdmin as component
};
