import { T as TSS_SERVER_FUNCTION, b as createServerFn } from "./server-Co6EBl3T.mjs";
import { createHmac, timingSafeEqual } from "crypto";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, s as stringType, e as enumType, r as recordType, a as anyType } from "../_libs/zod.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
var createServerRpc = (serverFnMeta, splitImportFn) => {
  const url = "/_serverFn/" + serverFnMeta.id;
  return Object.assign(splitImportFn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const TOKEN_TTL_MS = 1e3 * 60 * 60 * 12;
function getSecret() {
  return process.env.ADMIN_JWT_SECRET || "trailbuzz_dev_secret_change_me";
}
function b64url(input) {
  return Buffer.from(input).toString("base64url");
}
function signAdminToken(username) {
  const payload = b64url(
    JSON.stringify({ u: username, exp: Date.now() + TOKEN_TTL_MS })
  );
  const sig = createHmac("sha256", getSecret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}
function verifyAdminToken(token) {
  if (!token || typeof token !== "string" || !token.includes(".")) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expected = createHmac("sha256", getSecret()).update(payload).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (typeof data.exp !== "number" || data.exp < Date.now()) return false;
    return true;
  } catch {
    return false;
  }
}
function assertAdmin(token) {
  if (!verifyAdminToken(token)) {
    throw new Error("Unauthorized");
  }
}
async function admin() {
  const {
    supabaseAdmin
  } = await import("./client.server-D5ro3rAQ.mjs");
  return supabaseAdmin;
}
function timingEqual(a, b) {
  if (a.length !== b.length) return false;
  let out = 0;
  for (let i = 0; i < a.length; i++) out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return out === 0;
}
const adminLogin_createServerFn_handler = createServerRpc({
  id: "89f029f4fc21ed092423cd54f44fb61078423691288a3a89663a6e0973cd86ea",
  name: "adminLogin",
  filename: "src/lib/admin.functions.ts"
}, (opts) => adminLogin.__executeServer(opts));
const adminLogin = createServerFn({
  method: "POST"
}).validator((d) => objectType({
  username: stringType().min(1).max(120),
  password: stringType().min(1).max(200)
}).parse(d)).handler(adminLogin_createServerFn_handler, async ({
  data
}) => {
  const u = process.env.ADMIN_USERNAME || "";
  const p = process.env.ADMIN_PASSWORD || "";
  const ok = u.length > 0 && p.length > 0 && timingEqual(data.username, u) && timingEqual(data.password, p);
  if (!ok) throw new Error("Invalid username or password");
  return {
    token: signAdminToken(data.username)
  };
});
const adminVerify_createServerFn_handler = createServerRpc({
  id: "2d35ce91856a76fbd77563eeec02753145604fb03f957eb4d424b7168443c340",
  name: "adminVerify",
  filename: "src/lib/admin.functions.ts"
}, (opts) => adminVerify.__executeServer(opts));
const adminVerify = createServerFn({
  method: "POST"
}).validator((d) => objectType({
  token: stringType()
}).parse(d)).handler(adminVerify_createServerFn_handler, async ({
  data
}) => ({
  valid: verifyAdminToken(data.token)
}));
const adminList_createServerFn_handler = createServerRpc({
  id: "2a1221af605f33de14fcb3129215421dab3d887ea7a54786b11ee6fc22dd2385",
  name: "adminList",
  filename: "src/lib/admin.functions.ts"
}, (opts) => adminList.__executeServer(opts));
const adminList = createServerFn({
  method: "POST"
}).validator((d) => objectType({
  token: stringType(),
  table: enumType(["packages", "destinations", "blogs", "enquiries"])
}).parse(d)).handler(adminList_createServerFn_handler, async ({
  data
}) => {
  assertAdmin(data.token);
  const sb = await admin();
  const {
    data: rows,
    error
  } = await sb.from(data.table).select("*").order("created_at", {
    ascending: false
  });
  if (error) throw new Error(error.message);
  return {
    rows: rows ?? []
  };
});
const adminSave_createServerFn_handler = createServerRpc({
  id: "e2921565fc58605c252b36a2e7dc6a8b08a9505582e7584e3e47be7750b326dc",
  name: "adminSave",
  filename: "src/lib/admin.functions.ts"
}, (opts) => adminSave.__executeServer(opts));
const adminSave = createServerFn({
  method: "POST"
}).validator((d) => objectType({
  token: stringType(),
  table: enumType(["packages", "destinations", "blogs"]),
  id: stringType().nullable().optional(),
  values: recordType(stringType(), anyType())
}).parse(d)).handler(adminSave_createServerFn_handler, async ({
  data
}) => {
  assertAdmin(data.token);
  const sb = await admin();
  const tbl = sb.from(data.table);
  if (data.id) {
    const {
      error: error2
    } = await tbl.update(data.values).eq("id", data.id);
    if (error2) throw new Error(error2.message);
    return {
      ok: true,
      id: data.id
    };
  }
  const {
    data: inserted,
    error
  } = await tbl.insert(data.values).select("id").single();
  if (error) throw new Error(error.message);
  return {
    ok: true,
    id: inserted?.id
  };
});
const adminDelete_createServerFn_handler = createServerRpc({
  id: "b54307ac4d34e95076d59a570cf2390f961b96c0ba131b8afe0ae55ca874601e",
  name: "adminDelete",
  filename: "src/lib/admin.functions.ts"
}, (opts) => adminDelete.__executeServer(opts));
const adminDelete = createServerFn({
  method: "POST"
}).validator((d) => objectType({
  token: stringType(),
  table: enumType(["packages", "destinations", "blogs"]),
  id: stringType()
}).parse(d)).handler(adminDelete_createServerFn_handler, async ({
  data
}) => {
  assertAdmin(data.token);
  const sb = await admin();
  const {
    error
  } = await sb.from(data.table).delete().eq("id", data.id);
  if (error) throw new Error(error.message);
  return {
    ok: true
  };
});
const adminUpdateEnquiryStatus_createServerFn_handler = createServerRpc({
  id: "ca6b28c72e33bdfb6d924f1fef3da70256e43ad2784356aaffad461cdb391b09",
  name: "adminUpdateEnquiryStatus",
  filename: "src/lib/admin.functions.ts"
}, (opts) => adminUpdateEnquiryStatus.__executeServer(opts));
const adminUpdateEnquiryStatus = createServerFn({
  method: "POST"
}).validator((d) => objectType({
  token: stringType(),
  id: stringType(),
  status: enumType(["new", "contacted", "converted", "closed"])
}).parse(d)).handler(adminUpdateEnquiryStatus_createServerFn_handler, async ({
  data
}) => {
  assertAdmin(data.token);
  const sb = await admin();
  const {
    error
  } = await sb.from("enquiries").update({
    status: data.status
  }).eq("id", data.id);
  if (error) throw new Error(error.message);
  return {
    ok: true
  };
});
const adminAnalytics_createServerFn_handler = createServerRpc({
  id: "ad0c092d9068302d584e4ee6c929270ef251348f837bd3ea129892db963c741d",
  name: "adminAnalytics",
  filename: "src/lib/admin.functions.ts"
}, (opts) => adminAnalytics.__executeServer(opts));
const adminAnalytics = createServerFn({
  method: "POST"
}).validator((d) => objectType({
  token: stringType()
}).parse(d)).handler(adminAnalytics_createServerFn_handler, async ({
  data
}) => {
  assertAdmin(data.token);
  const sb = await admin();
  const since30 = new Date(Date.now() - 30 * 864e5).toISOString();
  const since7 = new Date(Date.now() - 7 * 864e5).toISOString();
  const startToday = /* @__PURE__ */ new Date();
  startToday.setHours(0, 0, 0, 0);
  const [pkg, dest, blog, enq, visits, enqRecent] = await Promise.all([sb.from("packages").select("id", {
    count: "exact",
    head: true
  }), sb.from("destinations").select("id", {
    count: "exact",
    head: true
  }), sb.from("blogs").select("id", {
    count: "exact",
    head: true
  }), sb.from("enquiries").select("id, source, status, created_at, name, package_name"), sb.from("page_visits").select("visited_at").gte("visited_at", since30), sb.from("enquiries").select("id, name, package_name, status, created_at").order("created_at", {
    ascending: false
  }).limit(5)]);
  const enquiries = enq.data ?? [];
  const visitRows = visits.data ?? [];
  const visitsByDay = {};
  for (let i = 29; i >= 0; i--) {
    const d = new Date(Date.now() - i * 864e5).toISOString().slice(0, 10);
    visitsByDay[d] = 0;
  }
  for (const v of visitRows) {
    const d = v.visited_at.slice(0, 10);
    if (d in visitsByDay) visitsByDay[d]++;
  }
  const visitsSeries = Object.entries(visitsByDay).map(([date, count]) => ({
    date: date.slice(5),
    count
  }));
  const weekBuckets = {};
  for (let i = 5; i >= 0; i--) weekBuckets[`W${6 - i}`] = 0;
  enquiries.forEach((e) => {
    const ageWeeks = Math.floor((Date.now() - new Date(e.created_at).getTime()) / (7 * 864e5));
    if (ageWeeks >= 0 && ageWeeks < 6) weekBuckets[`W${6 - ageWeeks}`]++;
  });
  const enquiriesByWeek = Object.entries(weekBuckets).map(([week, count]) => ({
    week,
    count
  }));
  const sourceMap = {};
  enquiries.forEach((e) => {
    const s = e.source || "website";
    sourceMap[s] = (sourceMap[s] || 0) + 1;
  });
  const enquiriesBySource = Object.entries(sourceMap).map(([name, value]) => ({
    name,
    value
  }));
  const newToday = enquiries.filter((e) => new Date(e.created_at) >= startToday).length;
  const visits7 = visitRows.filter((v) => new Date(v.visited_at).toISOString() >= since7).length;
  return {
    stats: {
      totalEnquiries: enquiries.length,
      newToday,
      totalPackages: pkg.count ?? 0,
      totalBlogs: blog.count ?? 0,
      totalDestinations: dest.count ?? 0,
      visits7
    },
    visitsSeries,
    enquiriesByWeek,
    enquiriesBySource,
    recentEnquiries: enqRecent.data ?? []
  };
});
export {
  adminAnalytics_createServerFn_handler,
  adminDelete_createServerFn_handler,
  adminList_createServerFn_handler,
  adminLogin_createServerFn_handler,
  adminSave_createServerFn_handler,
  adminUpdateEnquiryStatus_createServerFn_handler,
  adminVerify_createServerFn_handler
};
