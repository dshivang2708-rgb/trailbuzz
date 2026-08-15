import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { a as useQueryClient, u as useQuery, b as useMutation } from "../_libs/tanstack__react-query.mjs";
import { u as useRequireAdmin, a as useServerFn, g as getAdminToken, i as adminUpdateEnquiryStatus, d as adminList } from "./admin.functions-DUEvOrj-.mjs";
import { A as AdminShell, a as AdminHeader } from "./AdminShell-CBCXZpgX.mjs";
import { E as ENQUIRY_STATUSES } from "./router-C9n90t1R.mjs";
import { a as formatDate } from "./format-Bt_1lFKG.mjs";
import "../_libs/seroval.mjs";
import "../_libs/sonner.mjs";
import { D as Download } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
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
const statusColor = {
  new: "bg-primary/15 text-primary",
  contacted: "bg-amber-500/15 text-amber-600",
  converted: "bg-emerald-500/15 text-emerald-600",
  closed: "bg-muted text-muted-foreground"
};
function Enquiries() {
  const ready = useRequireAdmin();
  const qc = useQueryClient();
  const list = useServerFn(adminList);
  const updateStatus = useServerFn(adminUpdateEnquiryStatus);
  const [filter, setFilter] = reactExports.useState("All");
  const {
    data,
    isLoading
  } = useQuery({
    queryKey: ["admin-enquiries"],
    queryFn: () => list({
      data: {
        token: getAdminToken() ?? "",
        table: "enquiries"
      }
    }),
    enabled: ready
  });
  const mutation = useMutation({
    mutationFn: (v) => updateStatus({
      data: {
        token: getAdminToken() ?? "",
        id: v.id,
        status: v.status
      }
    }),
    onSuccess: () => qc.invalidateQueries({
      queryKey: ["admin-enquiries"]
    })
  });
  if (!ready) return null;
  const rows = data?.rows ?? [];
  const filtered = filter === "All" ? rows : rows.filter((r) => r.status === filter);
  function exportCsv() {
    const headers = ["Name", "Email", "Phone", "Package", "Travel Date", "Travelers", "Source", "Status", "Message", "Created"];
    const lines = filtered.map((r) => [r.name, r.email, r.phone, r.package_name, r.travel_date, r.num_travelers, r.source, r.status, r.message, r.created_at].map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","));
    const csv = [headers.join(","), ...lines].join("\n");
    const blob = new Blob([csv], {
      type: "text/csv"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `trailbuzz-enquiries-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminShell, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AdminHeader, { title: "Enquiries", subtitle: `${rows.length} total`, action: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: exportCsv, className: "flex items-center gap-2 rounded-lg border bg-card px-4 py-2 text-sm font-medium hover:bg-muted", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 16 }),
      " Export CSV"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 flex gap-2", children: ["All", ...ENQUIRY_STATUSES].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setFilter(s), className: `rounded-full px-3 py-1 text-sm capitalize ${filter === s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`, children: s }, s)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-2xl border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "border-b bg-muted/40 text-left text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 font-medium", children: "Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 font-medium", children: "Contact" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 font-medium", children: "Package" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 font-medium", children: "Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 font-medium", children: "Status" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
        isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 5, className: "p-6 text-center text-muted-foreground", children: "Loading…" }) }),
        filtered.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b last:border-0 align-top", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: r.name }),
            r.message && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 max-w-xs text-xs text-muted-foreground", children: r.message })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: r.email }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: r.phone })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: r.package_name || "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 whitespace-nowrap text-xs text-muted-foreground", children: formatDate(r.created_at) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: r.status, onChange: (e) => mutation.mutate({
            id: r.id,
            status: e.target.value
          }), className: `rounded-full px-2 py-1 text-xs font-medium capitalize outline-none ${statusColor[r.status] ?? ""}`, children: ENQUIRY_STATUSES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: s }, s)) }) })
        ] }, r.id)),
        !isLoading && filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 5, className: "p-6 text-center text-muted-foreground", children: "No enquiries." }) })
      ] })
    ] }) })
  ] });
}
export {
  Enquiries as component
};
