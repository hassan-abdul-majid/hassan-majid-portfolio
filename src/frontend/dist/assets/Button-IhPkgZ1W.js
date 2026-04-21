import { j as jsxRuntimeExports } from "./index-n2gVTdFd.js";
const sizeClasses = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg"
};
const variantClasses = {
  primary: [
    "relative overflow-hidden font-semibold rounded-lg",
    "bg-[var(--color-accent,#38bdf8)] text-[#0f172a]",
    "shadow-[0_0_20px_var(--color-glow,#0ea5e9)] hover:shadow-[0_0_32px_var(--color-glow,#0ea5e9)]",
    "hover:brightness-110 active:scale-95",
    "transition-all duration-300"
  ].join(" "),
  secondary: [
    "relative font-semibold rounded-lg",
    "bg-transparent border border-[var(--color-accent,#38bdf8)] text-[var(--color-accent,#38bdf8)]",
    "hover:bg-[var(--color-accent,#38bdf8)]/10",
    "transition-all duration-300"
  ].join(" "),
  ghost: [
    "font-medium bg-transparent text-foreground",
    "hover:text-[var(--color-accent,#38bdf8)] underline-offset-4 hover:underline",
    "transition-all duration-300"
  ].join(" ")
};
function Button({
  variant = "primary",
  size = "md",
  onClick,
  href,
  children,
  className = "",
  ariaLabel,
  disabled = false
}) {
  const classes = `inline-flex items-center gap-2 cursor-pointer ${sizeClasses[size]} ${variantClasses[variant]} ${disabled ? "opacity-50 pointer-events-none" : ""} ${className}`;
  if (href) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "a",
      {
        href,
        "aria-label": ariaLabel,
        className: classes,
        target: "_blank",
        rel: "noopener noreferrer",
        children
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick,
      "aria-label": ariaLabel,
      disabled,
      className: classes,
      children
    }
  );
}
export {
  Button as B
};
