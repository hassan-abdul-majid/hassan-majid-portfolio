import { useEffect, useRef, useState } from "react";
import { SectionWrapper } from "../components/SectionWrapper";
import { useLanguage } from "../context/LanguageContext";

interface TechSkill {
  icon: string;
  name: string;
  pct: number;
}

const TECH_SKILLS: TechSkill[] = [
  { icon: "🌐", name: "HTML5", pct: 95 },
  { icon: "🎨", name: "CSS3", pct: 90 },
  { icon: "⚡", name: "JavaScript ES6+", pct: 92 },
  { icon: "🔷", name: "TypeScript", pct: 85 },
  { icon: "⚛️", name: "React.js", pct: 95 },
  { icon: "💨", name: "Tailwind CSS", pct: 90 },
];

const PROF_SKILLS = [
  "Responsive Design",
  "Performance Optimization",
  "UI/UX Principles",
  "API Integration",
  "Component Architecture",
];

function SkillBar({
  skill,
  isVisible,
  index,
}: { skill: TechSkill; isVisible: boolean; index: number }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => setWidth(skill.pct), index * 120 + 200);
    return () => clearTimeout(timer);
  }, [isVisible, skill.pct, index]);

  const aosDir = index % 2 === 0 ? "fade-right" : "fade-left";

  return (
    <div
      data-aos={aosDir}
      data-aos-delay={index * 80}
      data-ocid={`skills.skill_bar.${index + 1}`}
      className="group"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg leading-none" aria-hidden="true">
            {skill.icon}
          </span>
          <span className="text-sm font-semibold text-[#e2e8f0] group-hover:text-[var(--color-accent,#22c55e)] transition-colors duration-300">
            {skill.name}
          </span>
        </div>
        <span className="text-xs font-mono font-bold text-[var(--color-accent,#22c55e)] tabular-nums">
          {width}%
        </span>
      </div>

      {/* Track */}
      <div
        className="relative h-2 rounded-full overflow-hidden"
        style={{ background: "rgba(255,255,255,0.08)" }}
      >
        {/* Glow behind bar */}
        <div
          className="absolute inset-y-0 left-0 rounded-full blur-sm opacity-50"
          style={{
            width: `${width}%`,
            background:
              "linear-gradient(90deg, var(--color-accent,#22c55e), var(--color-glow,#38bdf8))",
            transition: `width 0.9s cubic-bezier(0.4,0,0.2,1) ${index * 120}ms`,
          }}
        />
        {/* Actual bar */}
        <div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            width: `${width}%`,
            background:
              "linear-gradient(90deg, var(--color-accent,#22c55e), var(--color-glow,#38bdf8))",
            transition: `width 0.9s cubic-bezier(0.4,0,0.2,1) ${index * 120}ms`,
          }}
        />
        {/* Shimmer */}
        <div
          className="absolute inset-y-0 left-0 rounded-full overflow-hidden pointer-events-none"
          style={{
            width: `${width}%`,
            transition: `width 0.9s cubic-bezier(0.4,0,0.2,1) ${index * 120}ms`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full animate-[shimmer_2s_infinite_0.5s]" />
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [sectionVisible, setSectionVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSectionVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <SectionWrapper id="skills" className="relative overflow-hidden">
      {/* Background decorative blobs */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        aria-hidden="true"
      >
        <div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--color-accent,#22c55e) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--color-glow,#38bdf8) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        {/* Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span
            className="inline-block px-4 py-1.5 mb-4 text-xs font-bold tracking-widest uppercase rounded-full border"
            style={{
              color: "var(--color-accent,#22c55e)",
              borderColor: "var(--color-accent,#22c55e)",
              background: "rgba(34,197,94,0.08)",
            }}
          >
            expertise
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-black text-[#e2e8f0] mb-4 leading-tight">
            {t("skills.title")}
          </h2>
          <p className="max-w-xl mx-auto text-[#94a3b8] text-lg leading-relaxed">
            {t("skills.subtitle")}
          </p>
        </div>

        <div
          ref={sectionRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
        >
          {/* Technical Skills */}
          <div
            className="relative rounded-2xl p-6 sm:p-8"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(20px)",
            }}
          >
            {/* Corner accent */}
            <div
              className="absolute top-0 left-0 w-16 h-16 overflow-hidden rounded-tl-2xl pointer-events-none"
              aria-hidden="true"
            >
              <div
                className="absolute -top-8 -left-8 w-16 h-16 rounded-full opacity-50"
                style={{ background: "var(--color-accent,#22c55e)" }}
              />
            </div>

            <h3 className="text-xl font-display font-bold text-[#e2e8f0] mb-6 flex items-center gap-3">
              <span
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-base"
                style={{
                  background: "rgba(34,197,94,0.15)",
                  color: "var(--color-accent,#22c55e)",
                }}
              >
                💻
              </span>
              {t("skills.technical")}
            </h3>

            <div className="space-y-5" data-ocid="skills.technical_list">
              {TECH_SKILLS.map((skill, i) => (
                <SkillBar
                  key={skill.name}
                  skill={skill}
                  isVisible={sectionVisible}
                  index={i}
                />
              ))}
            </div>
          </div>

          {/* Professional Skills */}
          <div
            className="relative rounded-2xl p-6 sm:p-8 flex flex-col"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(20px)",
            }}
          >
            {/* Corner accent */}
            <div
              className="absolute top-0 right-0 w-16 h-16 overflow-hidden rounded-tr-2xl pointer-events-none"
              aria-hidden="true"
            >
              <div
                className="absolute -top-8 -right-8 w-16 h-16 rounded-full opacity-50"
                style={{ background: "var(--color-glow,#38bdf8)" }}
              />
            </div>

            <h3 className="text-xl font-display font-bold text-[#e2e8f0] mb-6 flex items-center gap-3">
              <span
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-base"
                style={{
                  background: "rgba(56,189,248,0.15)",
                  color: "var(--color-glow,#38bdf8)",
                }}
              >
                🚀
              </span>
              {t("skills.professional")}
            </h3>

            {/* Badges */}
            <div
              className="flex flex-wrap gap-3 mb-8"
              data-ocid="skills.professional_badges"
            >
              {PROF_SKILLS.map((s, i) => (
                <span
                  key={s}
                  data-aos="zoom-in"
                  data-aos-delay={i * 80 + 100}
                  data-ocid={`skills.badge.${i + 1}`}
                  className="group inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold cursor-default select-none transition-all duration-300 hover:scale-105"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "#e2e8f0",
                    backdropFilter: "blur(8px)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor =
                      "var(--color-accent,#22c55e)";
                    (e.currentTarget as HTMLElement).style.color =
                      "var(--color-accent,#22c55e)";
                    (e.currentTarget as HTMLElement).style.background =
                      "rgba(34,197,94,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor =
                      "rgba(255,255,255,0.12)";
                    (e.currentTarget as HTMLElement).style.color = "#e2e8f0";
                    (e.currentTarget as HTMLElement).style.background =
                      "rgba(255,255,255,0.05)";
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: "var(--color-accent,#22c55e)" }}
                    aria-hidden="true"
                  />
                  {s}
                </span>
              ))}
            </div>

            {/* Radial competency visual */}
            <div
              className="mt-auto pt-4 border-t"
              style={{ borderColor: "rgba(255,255,255,0.06)" }}
            >
              <p className="text-xs text-[#64748b] uppercase tracking-wider mb-4 font-semibold">
                Proficiency Overview
              </p>
              <div className="flex items-end gap-2 h-16">
                {TECH_SKILLS.map((skill, i) => (
                  <div
                    key={skill.name}
                    className="flex-1 flex flex-col items-center gap-1"
                  >
                    <div
                      className="w-full rounded-sm transition-all duration-700"
                      style={{
                        height: sectionVisible
                          ? `${(skill.pct / 100) * 52}px`
                          : "0px",
                        background:
                          "linear-gradient(180deg, var(--color-glow,#38bdf8), var(--color-accent,#22c55e))",
                        opacity: 0.7 + i * 0.05,
                        transitionDelay: `${i * 100 + 300}ms`,
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
