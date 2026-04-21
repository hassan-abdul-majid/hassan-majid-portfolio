import { SectionWrapper } from "../components/SectionWrapper";
import { useLanguage } from "../context/LanguageContext";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
  accentColor: string;
}

const QuoteIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-6 h-6 opacity-40"
    aria-hidden="true"
  >
    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
  </svg>
);

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Hassan delivered an exceptional portfolio with stunning animations. The attention to detail and clean architecture was exactly what we needed.",
    name: "Sarah K.",
    role: "Design Lead",
    initials: "SK",
    accentColor: "var(--color-glow, #38bdf8)",
  },
  {
    quote:
      "Impressed by the clean code and performance optimization skills. Hassan consistently goes beyond the brief and ships pixel-perfect results.",
    name: "Ahmed R.",
    role: "CTO",
    initials: "AR",
    accentColor: "var(--color-accent, #22c55e)",
  },
  {
    quote:
      "Best frontend developer I've worked with. Always delivers on time with exceptional quality and a proactive communication style.",
    name: "Maria L.",
    role: "Product Manager",
    initials: "ML",
    accentColor: "#a78bfa",
  },
];

export default function Testimonials() {
  const { t } = useLanguage();

  return (
    <SectionWrapper id="testimonials" className="relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-1/3 w-72 h-72 bg-[var(--color-glow,#38bdf8)]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="inline-block text-[var(--color-glow,#38bdf8)] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-[#e2e8f0] mb-4">
            {t("testimonials.title")}
          </h2>
          <p className="text-[#94a3b8] text-lg max-w-2xl mx-auto">
            {t("testimonials.subtitle")}
          </p>
        </div>

        {/* Cards Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
          data-ocid="testimonials.section"
        >
          {TESTIMONIALS.map((item, i) => (
            <div
              key={item.name}
              data-aos="fade-up"
              data-aos-delay={i * 120}
              data-ocid={`testimonials.item.${i + 1}`}
              className="group relative flex flex-col gap-5 p-7 rounded-2xl
                         border border-white/10 bg-white/5 backdrop-blur-xl
                         hover:border-white/20 hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)]
                         transition-all duration-500"
            >
              {/* Quote icon */}
              <div style={{ color: item.accentColor }}>
                <QuoteIcon />
              </div>

              {/* Quote text */}
              <p className="text-[#cbd5e1] text-sm leading-relaxed flex-1">
                "{item.quote}"
              </p>

              {/* Divider */}
              <div className="h-px bg-white/10" />

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold text-[#0f172a] flex-shrink-0 select-none"
                  style={{ backgroundColor: item.accentColor }}
                  aria-hidden="true"
                >
                  {item.initials}
                </div>
                <div>
                  <p className="text-[#e2e8f0] font-semibold text-sm">
                    {item.name}
                  </p>
                  <p className="text-[#64748b] text-xs">{item.role}</p>
                </div>

                {/* Stars */}
                <div className="ms-auto flex gap-0.5" aria-label="5 stars">
                  {(["s1", "s2", "s3", "s4", "s5"] as const).map((sk) => (
                    <svg
                      key={sk}
                      viewBox="0 0 12 12"
                      fill="#facc15"
                      className="w-3 h-3"
                      aria-hidden="true"
                    >
                      <path d="M6 .587l1.389 2.815 3.111.452-2.25 2.193.531 3.098L6 7.587 3.219 9.145l.531-3.098L1.5 3.854l3.111-.452z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
