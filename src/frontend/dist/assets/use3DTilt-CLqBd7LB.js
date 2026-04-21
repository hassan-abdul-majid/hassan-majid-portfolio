import { r as reactExports } from "./index-n2gVTdFd.js";
import { c as clamp } from "./helpers-Dljt1Oh_.js";
function use3DTilt(intensity = 15) {
  const ref = reactExports.useRef(null);
  const [style, setStyle] = reactExports.useState({
    transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)",
    transition: "transform 0.1s ease-out"
  });
  const handleMouseMove = reactExports.useCallback(
    (e) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;
      const rotateY = clamp(
        deltaX / (rect.width / 2) * intensity,
        -intensity,
        intensity
      );
      const rotateX = clamp(
        -deltaY / (rect.height / 2) * intensity,
        -intensity,
        intensity
      );
      setStyle({
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
        transition: "transform 0.1s ease-out"
      });
    },
    [intensity]
  );
  const handleMouseLeave = reactExports.useCallback(() => {
    setStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
    });
  }, []);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseLeave]);
  return { ref, style };
}
export {
  use3DTilt as u
};
