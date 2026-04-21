import { j as jsxRuntimeExports } from "./index-n2gVTdFd.js";
function SectionWrapper({
  id,
  className = "",
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      id,
      "aria-label": id.replace(/-/g, " "),
      className: `py-20 md:py-28 ${className}`,
      children
    }
  );
}
export {
  SectionWrapper as S
};
