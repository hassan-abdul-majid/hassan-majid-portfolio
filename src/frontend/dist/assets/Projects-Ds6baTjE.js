import { r as reactExports, j as jsxRuntimeExports, a as useLanguage } from "./index-n2gVTdFd.js";
import { B as Button } from "./Button-IhPkgZ1W.js";
import { u as use3DTilt } from "./use3DTilt-CLqBd7LB.js";
import { S as SectionWrapper } from "./SectionWrapper-DrW8haDz.js";
import "./helpers-Dljt1Oh_.js";
function Card({
  children,
  className = "",
  tilt = false,
  glowColor
}) {
  const { ref: tiltRef, style: tiltStyle } = use3DTilt(12);
  const plainRef = reactExports.useRef(null);
  const baseClasses = [
    "relative rounded-xl",
    "bg-white/5 backdrop-blur-xl",
    "border border-white/10",
    "transition-all duration-300",
    glowColor ? `hover:shadow-[0_8px_32px_${glowColor}]` : "hover:shadow-[0_8px_32px_var(--color-glow,#0ea5e9)]/20 hover:border-[var(--color-accent,#38bdf8)]/30",
    className
  ].join(" ");
  if (tilt) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        ref: (node) => {
          if (tiltRef) {
            tiltRef.current = node;
          }
          plainRef.current = node;
        },
        style: tiltStyle,
        className: baseClasses,
        children
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: baseClasses, children });
}
const PROJECTS = [
  {
    title: "DevFlow Dashboard",
    description: "A feature-rich developer analytics dashboard with real-time metrics, customizable widgets, and dark/light theming. Built for performance with virtualized lists and debounced filters.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Recharts"],
    github: "#",
    live: "#",
    accentColor: "#38bdf8",
    emoji: "📊",
    featured: true
  },
  {
    title: "Portfolio Builder",
    description: "A drag-and-drop portfolio generator that lets developers compose and publish their personal site in minutes. Supports custom domains, themes, and live preview via Context API state sync.",
    tech: ["React", "Vite", "Context API", "CSS Modules"],
    github: "#",
    live: "#",
    accentColor: "#22c55e",
    emoji: "🎨"
  },
  {
    title: "E-Commerce UI",
    description: "A sleek, high-conversion storefront interface with animated product cards, a multi-step checkout flow, and global cart state. Optimized for mobile with lazy-loaded images.",
    tech: ["React", "Redux", "Styled Components", "Framer"],
    github: "#",
    live: "#",
    accentColor: "#a855f7",
    emoji: "🛍️"
  }
];
function TechTag({ label, color }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: "inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold",
      style: {
        background: `${color}18`,
        border: `1px solid ${color}40`,
        color
      },
      children: label
    }
  );
}
function ProjectCard({
  project,
  index,
  t
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-aos": "fade-up",
      "data-aos-delay": index * 100,
      "data-ocid": `projects.card.${index + 1}`,
      className: "flex flex-col h-full",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { tilt: true, className: "flex flex-col h-full overflow-hidden group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-1 w-full transition-all duration-500 group-hover:h-1.5",
            style: {
              background: `linear-gradient(90deg, ${project.accentColor}, ${project.accentColor}80)`
            },
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col flex-1 p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0",
                style: {
                  background: `${project.accentColor}18`,
                  border: `1px solid ${project.accentColor}30`
                },
                "aria-hidden": "true",
                children: project.emoji
              }
            ),
            project.featured && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                "data-ocid": "projects.featured_badge",
                className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wide",
                style: {
                  background: `${project.accentColor}18`,
                  border: `1px solid ${project.accentColor}40`,
                  color: project.accentColor
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "w-1.5 h-1.5 rounded-full animate-pulse",
                      style: { background: project.accentColor },
                      "aria-hidden": "true"
                    }
                  ),
                  t("projects.featured")
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h3",
            {
              className: "text-xl font-display font-bold text-[#e2e8f0] mb-3 group-hover:transition-colors duration-300",
              style: { letterSpacing: "-0.01em" },
              children: project.title
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#94a3b8] text-sm leading-relaxed mb-5 flex-1", children: project.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex flex-wrap gap-2 mb-6",
              "data-ocid": `projects.tech_tags.${index + 1}`,
              children: project.tech.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(TechTag, { label: tag, color: project.accentColor }, tag))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-3 mt-auto pt-4 border-t",
              style: { borderColor: "rgba(255,255,255,0.06)" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    "data-ocid": `projects.github_button.${index + 1}`,
                    className: "flex-1",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        variant: "secondary",
                        size: "sm",
                        href: project.github,
                        ariaLabel: `View source code for ${project.title}`,
                        className: "w-full justify-center gap-2 border-opacity-50",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "svg",
                            {
                              xmlns: "http://www.w3.org/2000/svg",
                              width: "15",
                              height: "15",
                              viewBox: "0 0 24 24",
                              fill: "currentColor",
                              "aria-hidden": "true",
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" })
                            }
                          ),
                          t("projects.view_code")
                        ]
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    "data-ocid": `projects.live_button.${index + 1}`,
                    className: "flex-1",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        variant: "primary",
                        size: "sm",
                        href: project.live,
                        ariaLabel: `View live demo for ${project.title}`,
                        className: "w-full justify-center gap-2",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "svg",
                            {
                              xmlns: "http://www.w3.org/2000/svg",
                              width: "14",
                              height: "14",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "currentColor",
                              strokeWidth: "2.5",
                              strokeLinecap: "round",
                              strokeLinejoin: "round",
                              "aria-hidden": "true",
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "15 3 21 3 21 9" }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "10", y1: "14", x2: "21", y2: "3" })
                              ]
                            }
                          ),
                          t("projects.live_demo")
                        ]
                      }
                    )
                  }
                )
              ]
            }
          )
        ] })
      ] })
    }
  );
}
function Projects() {
  const { t } = useLanguage();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    SectionWrapper,
    {
      id: "projects",
      className: "relative overflow-hidden bg-[#0d1a2d]",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "pointer-events-none absolute inset-0 opacity-15",
            "aria-hidden": "true",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl",
                style: {
                  background: "radial-gradient(circle, var(--color-glow,#38bdf8) 0%, transparent 65%)"
                }
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "pointer-events-none absolute inset-0 opacity-5",
            "aria-hidden": "true",
            style: {
              backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
              backgroundSize: "60px 60px"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-16", "data-aos": "fade-up", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "inline-block px-4 py-1.5 mb-4 text-xs font-bold tracking-widest uppercase rounded-full border",
                style: {
                  color: "var(--color-glow,#38bdf8)",
                  borderColor: "var(--color-glow,#38bdf8)",
                  background: "rgba(56,189,248,0.08)"
                },
                children: "portfolio"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-4xl sm:text-5xl font-display font-black text-[#e2e8f0] mb-4 leading-tight", children: t("projects.title") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-xl mx-auto text-[#94a3b8] text-lg leading-relaxed", children: t("projects.subtitle") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8",
              "data-ocid": "projects.list",
              children: PROJECTS.map((project, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                ProjectCard,
                {
                  project,
                  index: i,
                  t
                },
                project.title
              ))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center mt-14",
              "data-aos": "fade-up",
              "data-aos-delay": "200",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#64748b] text-sm mb-5 tracking-wide", children: "More projects available on GitHub" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "secondary",
                    size: "md",
                    href: "https://github.com/hassanmajid",
                    ariaLabel: "View all projects on GitHub",
                    "data-ocid": "projects.github_cta_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "svg",
                        {
                          xmlns: "http://www.w3.org/2000/svg",
                          width: "18",
                          height: "18",
                          viewBox: "0 0 24 24",
                          fill: "currentColor",
                          "aria-hidden": "true",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" })
                        }
                      ),
                      "View All on GitHub"
                    ]
                  }
                )
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  Projects as default
};
