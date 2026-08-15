function formatINR(value) {
  if (value == null) return "—";
  return "₹" + Number(value).toLocaleString("en-IN");
}
function slugify(text) {
  return text.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
}
function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
export {
  formatDate as a,
  formatINR as f,
  slugify as s
};
