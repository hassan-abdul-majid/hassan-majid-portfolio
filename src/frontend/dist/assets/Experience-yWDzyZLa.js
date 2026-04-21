import { a as useLanguage, j as jsxRuntimeExports } from "./index-n2gVTdFd.js";
import { S as SectionWrapper } from "./SectionWrapper-DrW8haDz.js";
const CodeIcon = () => /* @__PURE__ */ jsxRuntimeExports.jsx(
  "svg",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    className: "w-8 h-8",
    "aria-hidden": "true",
    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "path",
      {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
      }
    )
  }
);
const PaletteIcon = () => /* @__PURE__ */ jsxRuntimeExports.jsx(
  "svg",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    className: "w-8 h-8",
    "aria-hidden": "true",
    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "path",
      {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42"
      }
    )
  }
);
const DevicesIcon = () => /* @__PURE__ */ jsxRuntimeExports.jsx(
  "svg",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    className: "w-8 h-8",
    "aria-hidden": "true",
    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "path",
      {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M10.5 19.5h3m-6.75 2.25h10.5a2.25 2.25 0 002.25-2.25v-15a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 4.5v15a2.25 2.25 0 002.25 2.25z"
      }
    )
  }
);
const BoltIcon = () => /* @__PURE__ */ jsxRuntimeExports.jsx(
  "svg",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    className: "w-8 h-8",
    "aria-hidden": "true",
    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "path",
      {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
      }
    )
  }
);
function Experience() {
  const { t } = useLanguage();
  const services = [
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CodeIcon, {}),
      title: "Frontend Development",
      description: "Build fast, scalable React apps with modern architecture and clean code standards.",
      number: "01"
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(PaletteIcon, {}),
      title: "UI/UX Design",
      description: "Modern user interfaces & experiences — from wireframes to polished pixel-perfect UI.",
      number: "02"
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(DevicesIcon, {}),
      title: "Responsive Web Design",
      description: "Perfect on all screen sizes — mobile-first layouts with fluid Tailwind CSS grids.",
      number: "03"
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BoltIcon, {}),
      title: "Performance Optimization",
      description: "Blazing fast load times through code splitting, lazy loading and render optimization.",
      number: "04"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    SectionWrapper,
    {
      id: "experience",
      className: "bg-[#0a0f1e] relative overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 pointer-events-none", "aria-hidden": "true", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-1/2 left-1/4 w-96 h-96 bg-[var(--color-accent,#22c55e)]/5 rounded-full blur-3xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 right-1/4 w-80 h-80 bg-[var(--color-glow,#38bdf8)]/5 rounded-full blur-3xl" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6 relative z-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-16", "data-aos": "fade-up", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block text-[var(--color-accent,#22c55e)] text-sm font-semibold tracking-[0.2em] uppercase mb-3", children: t("experience.services") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-4xl md:text-5xl font-display font-bold text-[#e2e8f0] mb-4", children: t("experience.title") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#94a3b8] text-lg max-w-2xl mx-auto", children: t("experience.subtitle") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto",
              "data-ocid": "experience.section",
              children: services.map((service, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  "data-aos": "zoom-in",
                  "data-aos-delay": i * 100,
                  "data-ocid": `experience.item.${i + 1}`,
                  className: "group relative p-7 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl\n                         hover:border-[var(--color-accent,#22c55e)]/40\n                         hover:shadow-[0_0_30px_var(--color-accent,#22c55e)]/15\n                         transition-all duration-500 cursor-default overflow-hidden",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl bg-gradient-to-br from-[var(--color-accent,#22c55e)]/5 to-transparent" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-5 right-6 text-5xl font-display font-black text-white/5 select-none group-hover:text-[var(--color-accent,#22c55e)]/10 transition-colors duration-500", children: service.number }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "mb-5 w-14 h-14 rounded-xl flex items-center justify-center\n                              bg-[var(--color-accent,#22c55e)]/10 text-[var(--color-accent,#22c55e)]\n                              group-hover:bg-[var(--color-accent,#22c55e)]/20 transition-colors duration-300",
                        children: service.icon
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-display font-bold text-[#e2e8f0] mb-2 group-hover:text-[var(--color-accent,#22c55e)] transition-colors duration-300", children: service.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#94a3b8] text-sm leading-relaxed", children: service.description })
                  ]
                },
                service.number
              ))
            }
          )
        ] })
      ]
    }
  );
}
export {
  Experience as default
};
