import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { A as AdminCrud } from "./AdminCrud-3FYkFkZJ.mjs";
import { P as PACKAGE_CATEGORIES, D as DIFFICULTIES, d as destinationsQuery } from "./router-C9n90t1R.mjs";
import { f as formatINR } from "./format-Bt_1lFKG.mjs";
import "../_libs/seroval.mjs";
import "../_libs/sonner.mjs";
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
function PackagesAdmin() {
  const {
    data: destinations
  } = useQuery(destinationsQuery);
  const destPairs = (destinations ?? []).map((d) => ({
    value: d.id,
    label: d.name
  }));
  const fields = [{
    name: "title",
    label: "Title",
    type: "text"
  }, {
    name: "slug",
    label: "Slug",
    type: "text"
  }, {
    name: "destination_id",
    label: "Destination",
    type: "select",
    optionPairs: destPairs
  }, {
    name: "category",
    label: "Category",
    type: "select",
    options: PACKAGE_CATEGORIES
  }, {
    name: "difficulty",
    label: "Difficulty",
    type: "select",
    options: DIFFICULTIES
  }, {
    name: "duration_days",
    label: "Days",
    type: "number"
  }, {
    name: "duration_nights",
    label: "Nights",
    type: "number"
  }, {
    name: "price_per_person",
    label: "Price / person (₹)",
    type: "number"
  }, {
    name: "original_price",
    label: "Original Price (₹)",
    type: "number"
  }, {
    name: "max_group_size",
    label: "Max Group Size",
    type: "number"
  }, {
    name: "badge",
    label: "Badge",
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
    name: "inclusions",
    label: "Inclusions (comma separated)",
    type: "tags"
  }, {
    name: "exclusions",
    label: "Exclusions (comma separated)",
    type: "tags"
  }, {
    name: "images",
    label: "Image URLs (comma separated)",
    type: "tags"
  }, {
    name: "itinerary",
    label: "Itinerary (JSON array)",
    type: "json",
    placeholder: '[{"day":1,"title":"...","details":"..."}]'
  }, {
    name: "is_featured",
    label: "Featured",
    type: "boolean"
  }, {
    name: "is_best_seller",
    label: "Best Seller",
    type: "boolean"
  }, {
    name: "status",
    label: "Status",
    type: "select",
    options: ["active", "inactive"]
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminCrud, { table: "packages", title: "Packages", fields, columns: [{
    key: "title",
    label: "Title"
  }, {
    key: "category",
    label: "Category"
  }, {
    key: "price_per_person",
    label: "Price",
    render: (r) => formatINR(r.price_per_person)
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
  PackagesAdmin as component
};
