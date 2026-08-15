import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { A as AdminCrud } from "./AdminCrud-3FYkFkZJ.mjs";
import { R as REGIONS } from "./router-C9n90t1R.mjs";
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
  name: "name",
  label: "Name",
  type: "text"
}, {
  name: "slug",
  label: "Slug",
  type: "text"
}, {
  name: "state",
  label: "State",
  type: "text"
}, {
  name: "region",
  label: "Region",
  type: "select",
  options: REGIONS
}, {
  name: "best_time_to_visit",
  label: "Best Time to Visit",
  type: "text"
}, {
  name: "weather",
  label: "Weather",
  type: "text"
}, {
  name: "cover_image",
  label: "Cover Image URL",
  type: "text",
  full: true
}, {
  name: "short_description",
  label: "Short Description",
  type: "textarea"
}, {
  name: "description",
  label: "Description",
  type: "textarea"
}, {
  name: "how_to_reach",
  label: "How to Reach",
  type: "textarea"
}, {
  name: "highlights",
  label: "Highlights (comma separated)",
  type: "tags"
}, {
  name: "images",
  label: "Image URLs (comma separated)",
  type: "tags"
}, {
  name: "is_featured",
  label: "Featured",
  type: "boolean"
}, {
  name: "status",
  label: "Status",
  type: "select",
  options: ["active", "inactive"]
}];
function DestinationsAdmin() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminCrud, { table: "destinations", title: "Destinations", fields, columns: [{
    key: "name",
    label: "Name"
  }, {
    key: "state",
    label: "State"
  }, {
    key: "region",
    label: "Region"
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
  DestinationsAdmin as component
};
