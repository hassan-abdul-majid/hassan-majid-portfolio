import { useRef } from "react";
import { use3DTilt } from "../hooks/use3DTilt";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
  glowColor?: string;
}

export function Card({
  children,
  className = "",
  tilt = false,
  glowColor,
}: CardProps) {
  const { ref: tiltRef, style: tiltStyle } = use3DTilt(12);
  const plainRef = useRef<HTMLDivElement>(null);

  const baseClasses = [
    "relative rounded-xl",
    "bg-white/5 backdrop-blur-xl",
    "border border-white/10",
    "transition-all duration-300",
    glowColor
      ? `hover:shadow-[0_8px_32px_${glowColor}]`
      : "hover:shadow-[0_8px_32px_var(--color-glow,#0ea5e9)]/20 hover:border-[var(--color-accent,#38bdf8)]/30",
    className,
  ].join(" ");

  if (tilt) {
    return (
      <div
        ref={(node) => {
          // Assign to both refs — tiltRef for event handling, direct for div typing
          if (tiltRef) {
            (tiltRef as React.MutableRefObject<HTMLElement | null>).current =
              node;
          }
          (plainRef as React.MutableRefObject<HTMLDivElement | null>).current =
            node;
        }}
        style={tiltStyle}
        className={baseClasses}
      >
        {children}
      </div>
    );
  }

  return <div className={baseClasses}>{children}</div>;
}
