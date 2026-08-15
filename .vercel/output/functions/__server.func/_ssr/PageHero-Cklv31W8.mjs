import { j as jsxRuntimeExports } from "../_libs/react.mjs";
function PageHero({
  title,
  subtitle,
  image
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative flex h-[44vh] min-h-[320px] items-end overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: image, alt: "", className: "absolute inset-0 h-full w-full object-cover" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0",
        style: { background: "linear-gradient(135deg, rgba(45,45,45,0.85), rgba(45,45,45,0.45))" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 mx-auto w-full max-w-7xl px-6 pb-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-serif text-4xl text-white md:text-5xl", children: title }),
      subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 max-w-xl text-white/85", children: subtitle })
    ] })
  ] });
}
export {
  PageHero as P
};
