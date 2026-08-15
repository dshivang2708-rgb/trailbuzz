import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { a as useQueryClient, u as useQuery, b as useMutation } from "../_libs/tanstack__react-query.mjs";
import { u as useRequireAdmin, a as useServerFn, d as adminList, e as adminSave, f as adminDelete, g as getAdminToken } from "./admin.functions-DUEvOrj-.mjs";
import { A as AdminShell, a as AdminHeader } from "./AdminShell-CBCXZpgX.mjs";
import { s as slugify } from "./format-Bt_1lFKG.mjs";
import { v as Plus, w as Pencil, x as Trash2, X, L as LoaderCircle } from "../_libs/lucide-react.mjs";
function AdminCrud({
  table,
  title,
  fields,
  columns
}) {
  const ready = useRequireAdmin();
  const qc = useQueryClient();
  const list = useServerFn(adminList);
  const save = useServerFn(adminSave);
  const del = useServerFn(adminDelete);
  const [editing, setEditing] = reactExports.useState(null);
  const [open, setOpen] = reactExports.useState(false);
  const { data, isLoading } = useQuery({
    queryKey: ["admin", table],
    queryFn: () => list({ data: { token: getAdminToken() ?? "", table } }),
    enabled: ready
  });
  const saveMut = useMutation({
    mutationFn: (v) => save({ data: { token: getAdminToken() ?? "", table, id: v.id, values: v.values } }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", table] });
      setOpen(false);
      setEditing(null);
    }
  });
  const delMut = useMutation({
    mutationFn: (id) => del({ data: { token: getAdminToken() ?? "", table, id } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin", table] })
  });
  if (!ready) return null;
  const rows = data?.rows ?? [];
  function startNew() {
    setEditing({});
    setOpen(true);
  }
  function startEdit(row) {
    setEditing(row);
    setOpen(true);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminShell, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AdminHeader,
      {
        title,
        subtitle: `${rows.length} items`,
        action: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            onClick: startNew,
            className: "flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16 }),
              " Add New"
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-2xl border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "border-b bg-muted/40 text-left text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        columns.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 font-medium", children: c.label }, c.key)),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "p-3 font-medium text-right", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
        isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: columns.length + 1, className: "p-6 text-center text-muted-foreground", children: "Loading…" }) }),
        rows.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b last:border-0", children: [
          columns.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: c.render ? c.render(row) : String(row[c.key] ?? "—") }, c.key)),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => startEdit(row), className: "rounded-lg p-2 hover:bg-muted", "aria-label": "Edit", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { size: 15 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => {
                  if (confirm("Delete this item?")) delMut.mutate(row.id);
                },
                className: "rounded-lg p-2 text-destructive hover:bg-destructive/10",
                "aria-label": "Delete",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 15 })
              }
            )
          ] }) })
        ] }, row.id)),
        !isLoading && rows.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: columns.length + 1, className: "p-6 text-center text-muted-foreground", children: "No items yet." }) })
      ] })
    ] }) }),
    open && editing && /* @__PURE__ */ jsxRuntimeExports.jsx(
      EditDrawer,
      {
        fields,
        row: editing,
        saving: saveMut.isPending,
        error: saveMut.error instanceof Error ? saveMut.error.message : "",
        onClose: () => {
          setOpen(false);
          setEditing(null);
        },
        onSave: (values) => saveMut.mutate({ id: editing.id ?? null, values })
      }
    )
  ] });
}
function EditDrawer({
  fields,
  row,
  onClose,
  onSave,
  saving,
  error
}) {
  const [form, setForm] = reactExports.useState(() => {
    const init = {};
    for (const f of fields) {
      const v = row[f.name];
      if (f.type === "tags") init[f.name] = Array.isArray(v) ? v.join(", ") : "";
      else if (f.type === "json") init[f.name] = v ? JSON.stringify(v, null, 2) : "";
      else if (f.type === "boolean") init[f.name] = !!v;
      else init[f.name] = v ?? "";
    }
    return init;
  });
  const [jsonErr, setJsonErr] = reactExports.useState("");
  function set(name, value) {
    setForm((p) => {
      const next = { ...p, [name]: value };
      if (name === "title" || name === "name") {
        const hasSlug = fields.some((f) => f.name === "slug");
        if (hasSlug && (!row.id || !p.slug)) next.slug = slugify(value);
      }
      return next;
    });
  }
  function submit(e) {
    e.preventDefault();
    setJsonErr("");
    const values = {};
    for (const f of fields) {
      const raw = form[f.name];
      if (f.type === "tags") {
        values[f.name] = String(raw || "").split(",").map((s) => s.trim()).filter(Boolean);
      } else if (f.type === "number") {
        values[f.name] = raw === "" || raw == null ? null : Number(raw);
      } else if (f.type === "boolean") {
        values[f.name] = !!raw;
      } else if (f.type === "json") {
        if (!raw) {
          values[f.name] = null;
          continue;
        }
        try {
          values[f.name] = JSON.parse(raw);
        } catch {
          setJsonErr(`Invalid JSON in ${f.label}`);
          return;
        }
      } else {
        values[f.name] = raw === "" ? null : raw;
      }
    }
    onSave(values);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 flex justify-end bg-black/40", onClick: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onClick: (e) => e.stopPropagation(),
      onSubmit: submit,
      className: "flex h-full w-full max-w-2xl flex-col bg-card shadow-2xl",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b px-6 py-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-bold", children: row.id ? "Edit" : "Add New" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onClose, className: "rounded-lg p-2 hover:bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 18 }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-6", children: [
          (error || jsonErr) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive", children: error || jsonErr }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: fields.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: f.full || f.type === "textarea" || f.type === "json" ? "col-span-2" : "col-span-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1 block text-sm font-medium", children: f.label }),
            f.type === "textarea" || f.type === "json" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "textarea",
              {
                value: form[f.name],
                onChange: (e) => set(f.name, e.target.value),
                placeholder: f.placeholder,
                rows: f.type === "json" ? 8 : 3,
                className: "w-full rounded-lg border border-input bg-background px-3 py-2 font-mono text-sm outline-none focus:border-primary"
              }
            ) : f.type === "select" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "select",
              {
                value: form[f.name],
                onChange: (e) => set(f.name, e.target.value),
                className: "w-full rounded-lg border border-input bg-background px-3 py-2 outline-none focus:border-primary",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "—" }),
                  f.optionPairs ? f.optionPairs.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o.value, children: o.label }, o.value)) : f.options?.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o, children: o }, o))
                ]
              }
            ) : f.type === "boolean" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 pt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: !!form[f.name], onChange: (e) => set(f.name, e.target.checked) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Yes" })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: f.type === "number" ? "number" : "text",
                value: form[f.name],
                onChange: (e) => set(f.name, e.target.value),
                placeholder: f.placeholder,
                className: "w-full rounded-lg border border-input bg-background px-3 py-2 outline-none focus:border-primary"
              }
            )
          ] }, f.name)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-3 border-t px-6 py-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onClose, className: "rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted", children: "Cancel" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "submit",
              disabled: saving,
              className: "flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-60",
              children: [
                saving && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 15, className: "animate-spin" }),
                " Save"
              ]
            }
          )
        ] })
      ]
    }
  ) });
}
export {
  AdminCrud as A
};
