import { a as useLanguage, j as jsxRuntimeExports } from "./index-n2gVTdFd.js";
import { S as SectionWrapper } from "./SectionWrapper-DrW8haDz.js";
const GH_USER = "hassanmajid";
const STATS_URL = `https://github-readme-stats.vercel.app/api?username=${GH_USER}&show_icons=true&theme=transparent&text_color=e2e8f0&icon_color=38bdf8&title_color=38bdf8&hide_border=true`;
const LANGS_URL = `https://github-readme-stats.vercel.app/api/top-langs/?username=${GH_USER}&layout=compact&theme=transparent&text_color=e2e8f0&icon_color=38bdf8&title_color=38bdf8&hide_border=true`;
const STREAK_URL = `https://github-readme-streak-stats.herokuapp.com/?user=${GH_USER}&theme=transparent&text_color=e2e8f0&ring=38bdf8&fire=22c55e&currStreakLabel=38bdf8&hide_border=true`;
const ACTIVITY_DOTS = Array.from(
  { length: 52 * 7 },
  (_, i) => {
    const seed = (i * 9301 + 49297) % 233280;
    return { level: seed % 5, key: `dot-${i}` };
  }
);
const OPACITIES = [
  "opacity-10",
  "opacity-25",
  "opacity-50",
  "opacity-75",
  "opacity-100"
];
function GitHubStats() {
  const { t } = useLanguage();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    SectionWrapper,
    {
      id: "github-stats",
      className: "bg-[#0a1120] relative overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "aria-hidden": "true",
            className: "pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-[600px] h-[2px]",
            style: {
              background: "linear-gradient(90deg, transparent, var(--color-accent,#38bdf8)60, transparent)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6 max-w-6xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-aos": "fade-up", className: "text-center mb-14", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "inline-block px-4 py-1 rounded-full text-xs font-semibold tracking-widest uppercase border mb-4",
                style: {
                  borderColor: "var(--color-accent,#38bdf8)50",
                  color: "var(--color-accent,#38bdf8)",
                  background: "var(--color-accent,#38bdf8)10"
                },
                children: "Open Source"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-4xl md:text-5xl text-[#e2e8f0]", children: t("github_stats.title") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-6 mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                "data-aos": "zoom-in",
                "data-aos-delay": "0",
                "data-ocid": "github_stats.stats_card",
                className: "relative rounded-2xl overflow-hidden border border-[var(--color-accent,#38bdf8)]/20 p-1",
                style: {
                  background: "linear-gradient(135deg, rgba(56,189,248,0.06) 0%, rgba(15,23,42,0.8) 100%)",
                  backdropFilter: "blur(20px)",
                  boxShadow: "0 0 40px rgba(56,189,248,0.08), inset 0 0 40px rgba(56,189,248,0.03)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl overflow-hidden p-2 flex items-center justify-center min-h-[180px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: STATS_URL,
                      alt: "Hassan Majid GitHub Stats",
                      className: "w-full max-w-md object-contain",
                      loading: "lazy",
                      decoding: "async"
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      "aria-hidden": "true",
                      className: "pointer-events-none absolute top-0 right-0 w-32 h-32 rounded-full",
                      style: {
                        background: "radial-gradient(circle, var(--color-accent,#38bdf8)15, transparent 70%)",
                        transform: "translate(30%, -30%)"
                      }
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                "data-aos": "zoom-in",
                "data-aos-delay": "150",
                "data-ocid": "github_stats.langs_card",
                className: "relative rounded-2xl overflow-hidden border border-[var(--color-glow,#22c55e)]/20 p-1",
                style: {
                  background: "linear-gradient(135deg, rgba(34,197,94,0.06) 0%, rgba(15,23,42,0.8) 100%)",
                  backdropFilter: "blur(20px)",
                  boxShadow: "0 0 40px rgba(34,197,94,0.08), inset 0 0 40px rgba(34,197,94,0.03)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl overflow-hidden p-2 flex items-center justify-center min-h-[180px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: LANGS_URL,
                      alt: "Hassan Majid Top Languages",
                      className: "w-full max-w-md object-contain",
                      loading: "lazy",
                      decoding: "async"
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      "aria-hidden": "true",
                      className: "pointer-events-none absolute bottom-0 left-0 w-32 h-32 rounded-full",
                      style: {
                        background: "radial-gradient(circle, rgba(34,197,94,0.15), transparent 70%)",
                        transform: "translate(-30%, 30%)"
                      }
                    }
                  )
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "data-aos": "zoom-in",
              "data-aos-delay": "300",
              "data-ocid": "github_stats.streak_card",
              className: "relative rounded-2xl overflow-hidden border border-white/10 p-1 mb-10",
              style: {
                background: "linear-gradient(135deg, rgba(56,189,248,0.04) 0%, rgba(34,197,94,0.04) 50%, rgba(15,23,42,0.8) 100%)",
                backdropFilter: "blur(20px)",
                boxShadow: "0 0 40px rgba(56,189,248,0.05)"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl overflow-hidden p-2 flex items-center justify-center min-h-[160px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: STREAK_URL,
                  alt: "Hassan Majid GitHub Streak",
                  className: "w-full max-w-2xl object-contain",
                  loading: "lazy",
                  decoding: "async"
                }
              ) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-aos": "fade-up",
              "data-aos-delay": "400",
              "data-ocid": "github_stats.heatmap",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-[#e2e8f0]/40 text-sm font-body mb-4", children: "Contribution Activity" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "rounded-2xl border border-white/10 p-5 overflow-x-auto",
                    style: {
                      background: "rgba(15,23,42,0.6)",
                      backdropFilter: "blur(16px)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "grid gap-[3px] mx-auto",
                          style: {
                            gridTemplateColumns: "repeat(52, minmax(0, 1fr))",
                            gridTemplateRows: "repeat(7, minmax(0, 1fr))",
                            gridAutoFlow: "column",
                            width: "fit-content",
                            minWidth: "600px"
                          },
                          children: ACTIVITY_DOTS.map((dot) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: `w-3 h-3 rounded-sm ${OPACITIES[dot.level]} transition-smooth hover:opacity-100`,
                              style: {
                                background: dot.level === 0 ? "#1e293b" : "var(--color-accent,#22c55e)"
                              },
                              title: `${dot.level} contributions`
                            },
                            dot.key
                          ))
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-2 mt-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#e2e8f0]/30 text-xs font-body", children: "Less" }),
                        [0, 1, 2, 3, 4].map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: `w-3 h-3 rounded-sm ${OPACITIES[l]}`,
                            style: {
                              background: l === 0 ? "#1e293b" : "var(--color-accent,#22c55e)"
                            }
                          },
                          l
                        )),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#e2e8f0]/30 text-xs font-body", children: "More" })
                      ] })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "data-aos": "fade-up",
              "data-aos-delay": "500",
              className: "flex justify-center mt-10",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: `https://github.com/${GH_USER}`,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  "aria-label": "View full GitHub profile",
                  "data-ocid": "github_stats.profile_link",
                  className: "inline-flex items-center gap-3 px-6 py-3 rounded-xl border border-white/10 text-[#e2e8f0]/70 hover:text-[var(--color-accent,#38bdf8)] hover:border-[var(--color-accent,#38bdf8)]/40 hover:bg-[var(--color-accent,#38bdf8)]/10 transition-smooth font-body text-sm",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "svg",
                      {
                        width: "18",
                        height: "18",
                        viewBox: "0 0 24 24",
                        fill: "currentColor",
                        "aria-hidden": "true",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" })
                      }
                    ),
                    "View Full GitHub Profile →"
                  ]
                }
              )
            }
          )
        ] })
      ]
    }
  );
}
export {
  GitHubStats as default
};
