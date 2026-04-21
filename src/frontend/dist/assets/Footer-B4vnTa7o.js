import { a as useLanguage, j as jsxRuntimeExports } from "./index-n2gVTdFd.js";
import { s as smoothScroll } from "./helpers-Dljt1Oh_.js";
const GitHubIcon = () => /* @__PURE__ */ jsxRuntimeExports.jsx(
  "svg",
  {
    viewBox: "0 0 24 24",
    fill: "currentColor",
    className: "w-4 h-4",
    "aria-hidden": "true",
    children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" })
  }
);
const LinkedInIcon = () => /* @__PURE__ */ jsxRuntimeExports.jsx(
  "svg",
  {
    viewBox: "0 0 24 24",
    fill: "currentColor",
    className: "w-4 h-4",
    "aria-hidden": "true",
    children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" })
  }
);
const TwitterIcon = () => /* @__PURE__ */ jsxRuntimeExports.jsx(
  "svg",
  {
    viewBox: "0 0 24 24",
    fill: "currentColor",
    className: "w-4 h-4",
    "aria-hidden": "true",
    children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" })
  }
);
const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" }
];
const SOCIAL_LINKS = [
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(GitHubIcon, {}),
    label: "GitHub",
    href: "https://github.com/hassanmajid"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(LinkedInIcon, {}),
    label: "LinkedIn",
    href: "https://linkedin.com/in/hassanmajid"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TwitterIcon, {}),
    label: "Twitter / X",
    href: "https://twitter.com/hassanmajid"
  }
];
function Footer() {
  const { t } = useLanguage();
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "footer",
    {
      "aria-label": "Site footer",
      className: "relative bg-[#070d1a] border-t border-white/5",
      "data-ocid": "footer.section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[var(--color-accent,#22c55e)]/40 to-transparent",
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6 py-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row items-center justify-between gap-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center md:items-start gap-1 text-center md:text-start", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => smoothScroll("home"),
                  "aria-label": "Back to top",
                  className: "font-display font-bold text-xl text-[#e2e8f0] hover:text-[var(--color-accent,#22c55e)] transition-colors duration-300 bg-transparent border-none p-0 cursor-pointer",
                  "data-ocid": "footer.link",
                  children: "Hassan Majid"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#475569]", children: t("footer.built_with") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { "aria-label": "Footer navigation", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex flex-wrap justify-center gap-x-6 gap-y-2", children: NAV_LINKS.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: link.href,
                onClick: (e) => {
                  e.preventDefault();
                  smoothScroll(link.href.slice(1));
                },
                className: "text-xs text-[#64748b] hover:text-[var(--color-glow,#38bdf8)] transition-colors duration-300",
                "data-ocid": "footer.link",
                children: link.label
              }
            ) }, link.href)) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex items-center gap-3",
                "aria-label": "Social media links",
                children: SOCIAL_LINKS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: s.href,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "aria-label": s.label,
                    "data-ocid": "footer.link",
                    className: "w-8 h-8 rounded-lg flex items-center justify-center\n                           text-[#475569] hover:text-[var(--color-accent,#22c55e)]\n                           border border-white/5 hover:border-[var(--color-accent,#22c55e)]/30\n                           bg-white/5 hover:bg-[var(--color-accent,#22c55e)]/10\n                           transition-all duration-300",
                    children: s.icon
                  },
                  s.label
                ))
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-[#334155]", children: [
              "© ",
              year,
              " Hassan Majid. ",
              t("footer.rights")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-[#334155]", children: [
              "Built with love using",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: caffeineUrl,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "text-[#475569] hover:text-[var(--color-glow,#38bdf8)] transition-colors duration-300",
                  children: "caffeine.ai"
                }
              )
            ] })
          ] })
        ] })
      ]
    }
  );
}
export {
  Footer as default
};
