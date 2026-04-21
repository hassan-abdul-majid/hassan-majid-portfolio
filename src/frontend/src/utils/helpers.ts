/**
 * Smoothly scrolls to a section by its id.
 * Falls back to instant scroll if reduced-motion is preferred.
 */
export function smoothScroll(targetId: string): void {
  const el = document.getElementById(targetId);
  if (!el) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  el.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    block: "start",
  });
}

/**
 * Clamps a number between min and max.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Creates a debounced version of the given function.
 */
// biome-ignore lint/suspicious/noExplicitAny: generic debounce utility
export function debounce<T extends (...args: any[]) => any>(
  fn: T,
  delay: number,
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/**
 * Returns a stagger AOS delay string (e.g. "200").
 */
export function getRandomDelay(max = 600): string {
  const steps = [0, 100, 200, 300, 400, 500, 600].filter((s) => s <= max);
  return String(steps[Math.floor(Math.random() * steps.length)]);
}
