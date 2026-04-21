function smoothScroll(targetId) {
  const el = document.getElementById(targetId);
  if (!el) return;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  el.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    block: "start"
  });
}
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
export {
  clamp as c,
  smoothScroll as s
};
