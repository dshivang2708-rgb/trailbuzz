import { r as reactExports } from "../_libs/react.mjs";
import { e as useNavigate, u as useRouter } from "../_libs/tanstack__react-router.mjs";
import { m as isRedirect } from "../_libs/tanstack__router-core.mjs";
import { b as createServerFn, T as TSS_SERVER_FUNCTION, g as getServerFnById } from "./server-Co6EBl3T.mjs";
import { o as objectType, e as enumType, s as stringType, r as recordType, a as anyType } from "../_libs/zod.mjs";
function useServerFn(serverFn) {
  const router = useRouter();
  return reactExports.useCallback(async (...args) => {
    try {
      const res = await serverFn(...args);
      if (isRedirect(res)) throw res;
      return res;
    } catch (err) {
      if (isRedirect(err)) {
        err.options._fromLocation = router.stores.location.get();
        return router.navigate(router.resolveRedirect(err).options);
      }
      throw err;
    }
  }, [router, serverFn]);
}
function getAdminToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("tb_admin_token");
}
function setAdminToken(token) {
  localStorage.setItem("tb_admin_token", token);
}
function clearAdminToken() {
  localStorage.removeItem("tb_admin_token");
}
function useRequireAdmin() {
  const navigate = useNavigate();
  const [ready, setReady] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!getAdminToken()) {
      navigate({ to: "/admin/login" });
    } else {
      setReady(true);
    }
  }, [navigate]);
  return ready;
}
var createSsrRpc = (functionId) => {
  const url = "/_serverFn/" + functionId;
  const serverFnMeta = { id: functionId };
  const fn = async (...args) => {
    return (await getServerFnById(functionId))(...args);
  };
  return Object.assign(fn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const adminLogin = createServerFn({
  method: "POST"
}).validator((d) => objectType({
  username: stringType().min(1).max(120),
  password: stringType().min(1).max(200)
}).parse(d)).handler(createSsrRpc("89f029f4fc21ed092423cd54f44fb61078423691288a3a89663a6e0973cd86ea"));
createServerFn({
  method: "POST"
}).validator((d) => objectType({
  token: stringType()
}).parse(d)).handler(createSsrRpc("2d35ce91856a76fbd77563eeec02753145604fb03f957eb4d424b7168443c340"));
const adminList = createServerFn({
  method: "POST"
}).validator((d) => objectType({
  token: stringType(),
  table: enumType(["packages", "destinations", "blogs", "enquiries"])
}).parse(d)).handler(createSsrRpc("2a1221af605f33de14fcb3129215421dab3d887ea7a54786b11ee6fc22dd2385"));
const adminSave = createServerFn({
  method: "POST"
}).validator((d) => objectType({
  token: stringType(),
  table: enumType(["packages", "destinations", "blogs"]),
  id: stringType().nullable().optional(),
  values: recordType(stringType(), anyType())
}).parse(d)).handler(createSsrRpc("e2921565fc58605c252b36a2e7dc6a8b08a9505582e7584e3e47be7750b326dc"));
const adminDelete = createServerFn({
  method: "POST"
}).validator((d) => objectType({
  token: stringType(),
  table: enumType(["packages", "destinations", "blogs"]),
  id: stringType()
}).parse(d)).handler(createSsrRpc("b54307ac4d34e95076d59a570cf2390f961b96c0ba131b8afe0ae55ca874601e"));
const adminUpdateEnquiryStatus = createServerFn({
  method: "POST"
}).validator((d) => objectType({
  token: stringType(),
  id: stringType(),
  status: enumType(["new", "contacted", "converted", "closed"])
}).parse(d)).handler(createSsrRpc("ca6b28c72e33bdfb6d924f1fef3da70256e43ad2784356aaffad461cdb391b09"));
const adminAnalytics = createServerFn({
  method: "POST"
}).validator((d) => objectType({
  token: stringType()
}).parse(d)).handler(createSsrRpc("ad0c092d9068302d584e4ee6c929270ef251348f837bd3ea129892db963c741d"));
export {
  useServerFn as a,
  adminAnalytics as b,
  clearAdminToken as c,
  adminList as d,
  adminSave as e,
  adminDelete as f,
  getAdminToken as g,
  adminLogin as h,
  adminUpdateEnquiryStatus as i,
  setAdminToken as s,
  useRequireAdmin as u
};
