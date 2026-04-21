interface SectionWrapperProps {
  id: string;
  className?: string;
  children: React.ReactNode;
}

export function SectionWrapper({
  id,
  className = "",
  children,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      aria-label={id.replace(/-/g, " ")}
      className={`py-20 md:py-28 ${className}`}
    >
      {children}
    </section>
  );
}
