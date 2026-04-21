import { a as useLanguage, j as jsxRuntimeExports } from "./index-n2gVTdFd.js";
import { B as Button } from "./Button-IhPkgZ1W.js";
import { S as SectionWrapper } from "./SectionWrapper-DrW8haDz.js";
import { u as use3DTilt } from "./use3DTilt-CLqBd7LB.js";
import "./helpers-Dljt1Oh_.js";
const STATS = [
  { value: "3+", label: "Years Experience" },
  { value: "20+", label: "Projects Built" },
  { value: "5+", label: "Happy Clients" }
];
const CODE_LINES = [
  {
    id: "line-0",
    indent: 0,
    tokens: [
      { t: "const ", c: "#38bdf8" },
      { t: "dev", c: "#e2e8f0" },
      { t: " = {", c: "#e2e8f0" }
    ]
  },
  {
    id: "line-1",
    indent: 2,
    tokens: [
      { t: "name:", c: "#94a3b8" },
      { t: ' "Hassan Majid"', c: "#22c55e" },
      { t: ",", c: "#e2e8f0" }
    ]
  },
  {
    id: "line-2",
    indent: 2,
    tokens: [
      { t: "role:", c: "#94a3b8" },
      { t: ' "Frontend Dev"', c: "#22c55e" },
      { t: ",", c: "#e2e8f0" }
    ]
  },
  {
    id: "line-3",
    indent: 2,
    tokens: [
      { t: "stack:", c: "#94a3b8" },
      { t: " [", c: "#e2e8f0" }
    ]
  },
  {
    id: "line-4",
    indent: 4,
    tokens: [
      { t: '"React"', c: "#22c55e" },
      { t: ",", c: "#e2e8f0" }
    ]
  },
  {
    id: "line-5",
    indent: 4,
    tokens: [
      { t: '"TypeScript"', c: "#22c55e" },
      { t: ",", c: "#e2e8f0" }
    ]
  },
  {
    id: "line-6",
    indent: 4,
    tokens: [
      { t: '"Tailwind"', c: "#22c55e" },
      { t: ",", c: "#e2e8f0" }
    ]
  },
  {
    id: "line-7",
    indent: 2,
    tokens: [{ t: "],", c: "#e2e8f0" }]
  },
  {
    id: "line-8",
    indent: 2,
    tokens: [
      { t: "passion:", c: "#94a3b8" },
      { t: " true", c: "#38bdf8" },
      { t: ",", c: "#e2e8f0" }
    ]
  },
  {
    id: "line-9",
    indent: 0,
    tokens: [{ t: "};", c: "#e2e8f0" }]
  }
];
function About() {
  const { t } = useLanguage();
  const { ref: tiltRef, style: tiltStyle } = use3DTilt(8);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    SectionWrapper,
    {
      id: "about",
      className: "bg-[#0f172a] relative overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "aria-hidden": "true",
            className: "pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full opacity-10",
            style: {
              background: "radial-gradient(circle, var(--color-accent,#38bdf8) 0%, transparent 70%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6 max-w-6xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-aos": "fade-up", className: "flex justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "px-4 py-1 rounded-full text-xs font-semibold tracking-widest uppercase border",
              style: {
                borderColor: "rgba(56,189,248,0.3)",
                color: "var(--color-accent,#38bdf8)",
                background: "rgba(56,189,248,0.08)"
              },
              children: "About Me"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-12 lg:gap-20 items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-aos": "fade-right", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h2",
                {
                  "data-ocid": "about.title",
                  className: "font-display font-black text-4xl md:text-5xl leading-tight mb-6 text-[#e2e8f0]",
                  children: t("about.title")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#e2e8f0]/70 text-base md:text-lg leading-relaxed mb-4 font-body", children: t("about.bio") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#e2e8f0]/70 text-base md:text-lg leading-relaxed mb-8 font-body", children: t("about.bio2") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4 mb-8", children: STATS.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  "data-aos": "zoom-in",
                  "data-aos-delay": i * 100,
                  "data-ocid": `about.stat.${i + 1}`,
                  className: "flex flex-col items-center p-4 rounded-xl border border-white/10",
                  style: {
                    background: "linear-gradient(135deg, rgba(56,189,248,0.07), rgba(34,197,94,0.04))",
                    backdropFilter: "blur(12px)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "font-display font-black text-2xl md:text-3xl bg-clip-text text-transparent",
                        style: {
                          backgroundImage: "linear-gradient(135deg, var(--color-accent,#38bdf8), var(--color-glow,#22c55e))"
                        },
                        children: s.value
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#e2e8f0]/50 text-xs mt-1 text-center font-body", children: s.label })
                  ]
                },
                s.label
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "secondary",
                  size: "md",
                  href: "#resume",
                  ariaLabel: "Download resume",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "svg",
                      {
                        width: "16",
                        height: "16",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        "aria-hidden": "true",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "7 10 12 15 17 10" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-ocid": "about.download_button", children: t("about.download_resume") })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-aos": "fade-left", className: "flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                ref: tiltRef,
                style: tiltStyle,
                "data-ocid": "about.terminal_card",
                className: "w-full max-w-sm rounded-2xl overflow-hidden border border-white/10",
                role: "presentation",
                "aria-hidden": "true",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center gap-2 px-4 py-3",
                      style: {
                        background: "rgba(15,23,42,0.9)",
                        backdropFilter: "blur(16px)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 rounded-full bg-red-500/80" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 rounded-full bg-yellow-500/80" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 rounded-full bg-green-500/80" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-xs text-[#e2e8f0]/30 font-mono", children: "dev.config.ts" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "px-5 py-5 font-mono text-sm leading-relaxed",
                      style: {
                        background: "linear-gradient(160deg, rgba(15,23,42,0.95) 0%, rgba(30,41,59,0.92) 100%)",
                        backdropFilter: "blur(20px)"
                      },
                      children: [
                        CODE_LINES.map((line) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { paddingLeft: line.indent * 8 }, children: line.tokens.map((tok, j) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            style: { color: tok.c },
                            children: tok.t
                          },
                          `${line.id}-tok-${j}`
                        )) }, line.id)),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center gap-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--color-accent,#38bdf8)" }, children: ">" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: "inline-block w-2 h-4 bg-[var(--color-accent,#38bdf8)] animate-pulse",
                              style: { verticalAlign: "middle" }
                            }
                          )
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      style: {
                        height: 2,
                        background: "linear-gradient(90deg, var(--color-accent,#38bdf8), var(--color-glow,#22c55e), transparent)"
                      }
                    }
                  )
                ]
              }
            ) })
          ] })
        ] })
      ]
    }
  );
}
export {
  About as default
};
