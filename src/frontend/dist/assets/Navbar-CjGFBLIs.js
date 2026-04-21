import { u as useTheme, a as useLanguage, r as reactExports, j as jsxRuntimeExports } from "./index-n2gVTdFd.js";
import { s as smoothScroll } from "./helpers-Dljt1Oh_.js";
const NAV_LINKS = [
  { id: "home", labelKey: "home" },
  { id: "about", labelKey: "about" },
  { id: "skills", labelKey: "skills" },
  { id: "projects", labelKey: "projects" },
  { id: "experience", labelKey: "experience" },
  { id: "contact", labelKey: "contact" }
];
const LANGUAGES = [
  { code: "en", label: "English", flag: "EN" },
  { code: "zh", label: "中文", flag: "中文" },
  { code: "ar", label: "عربي", flag: "عربي" },
  { code: "ur", label: "اردو", flag: "اردو" },
  { code: "tr", label: "Türkçe", flag: "TR" }
];
const COLOR_SWATCHES = [
  { theme: "neon-blue", hex: "#38bdf8", label: "Neon Blue" },
  { theme: "green", hex: "#22c55e", label: "Green" },
  { theme: "purple", hex: "#a855f7", label: "Purple" },
  { theme: "orange", hex: "#f97316", label: "Orange" }
];
function IconSun({ className = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      className,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "12", y1: "1", x2: "12", y2: "3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "12", y1: "21", x2: "12", y2: "23" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "4.22", y1: "4.22", x2: "5.64", y2: "5.64" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "18.36", y1: "18.36", x2: "19.78", y2: "19.78" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "1", y1: "12", x2: "3", y2: "12" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "21", y1: "12", x2: "23", y2: "12" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "4.22", y1: "19.78", x2: "5.64", y2: "18.36" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "18.36", y1: "5.64", x2: "19.78", y2: "4.22" })
      ]
    }
  );
}
function IconMoon({ className = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      className,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" })
    }
  );
}
function IconMenu({ className = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      className,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "3", y1: "6", x2: "21", y2: "6" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "3", y1: "12", x2: "21", y2: "12" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "3", y1: "18", x2: "21", y2: "18" })
      ]
    }
  );
}
function IconClose({ className = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      className,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
      ]
    }
  );
}
function IconGlobe({ className = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      className,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "10" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "2", y1: "12", x2: "22", y2: "12" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" })
      ]
    }
  );
}
function IconChevronDown({ className = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      className,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2.5,
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "6 9 12 15 18 9" })
    }
  );
}
function IconCheck({ className = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      className,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 3,
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "20 6 9 17 4 12" })
    }
  );
}
function useActiveSection(ids) {
  const [active, setActive] = reactExports.useState("home");
  reactExports.useEffect(() => {
    const observers = [];
    for (const id of ids) {
      const el = document.getElementById(id);
      if (!el) continue;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { threshold: 0.4, rootMargin: "-60px 0px -40% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    }
    return () => {
      for (const o of observers) o.disconnect();
    };
  }, [ids]);
  return active;
}
function useColorClasses(colorTheme) {
  const accentGlowClass = colorTheme === "neon-blue" ? "shadow-cyan-400/60" : colorTheme === "green" ? "shadow-green-400/60" : colorTheme === "purple" ? "shadow-purple-400/60" : "shadow-orange-400/60";
  const accentTextClass = colorTheme === "neon-blue" ? "text-cyan-400" : colorTheme === "green" ? "text-green-400" : colorTheme === "purple" ? "text-purple-400" : "text-orange-400";
  const accentBgClass = colorTheme === "neon-blue" ? "bg-cyan-400" : colorTheme === "green" ? "bg-green-400" : colorTheme === "purple" ? "bg-purple-400" : "bg-orange-400";
  return { accentGlowClass, accentTextClass, accentBgClass };
}
function Navbar() {
  const { darkMode, colorTheme, toggleDarkMode, setColorTheme } = useTheme();
  const { language, setLanguage, t, isRTL } = useLanguage();
  const activeSection = useActiveSection(NAV_LINKS.map((l) => l.id));
  const { accentGlowClass, accentTextClass, accentBgClass } = useColorClasses(colorTheme);
  const [mobileOpen, setMobileOpen] = reactExports.useState(false);
  const [langOpen, setLangOpen] = reactExports.useState(false);
  const [scrolled, setScrolled] = reactExports.useState(false);
  const langDropdownRef = reactExports.useRef(null);
  const mobileMenuRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  reactExports.useEffect(() => {
    const handler = (e) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);
  reactExports.useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setLangOpen(false);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);
  reactExports.useEffect(() => {
    if (!mobileOpen || !mobileMenuRef.current) return;
    const focusable = mobileMenuRef.current.querySelectorAll(
      'button,[tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length > 0) focusable[0].focus();
  }, [mobileOpen]);
  reactExports.useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);
  const handleNavClick = (id) => {
    smoothScroll(id);
    setMobileOpen(false);
  };
  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const currentLang = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "header",
      {
        className: [
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          "backdrop-blur-xl border-b border-white/10",
          scrolled ? "bg-black/60 shadow-lg shadow-black/30" : "bg-white/5"
        ].join(" "),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "nav",
          {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4",
            "aria-label": "Main navigation",
            dir: isRTL ? "rtl" : "ltr",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: handleLogoClick,
                  className: "flex items-center gap-2.5 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-lg",
                  "aria-label": "Hassan Majid — scroll to top",
                  "data-ocid": "navbar.logo",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: [
                          "w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold font-display",
                          "border border-white/20 transition-smooth group-hover:scale-105",
                          accentBgClass,
                          "text-black"
                        ].join(" "),
                        "aria-hidden": "true",
                        children: "HM"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:block font-display font-semibold text-base text-foreground/90 group-hover:text-foreground transition-colors", children: "Hassan Majid" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "hidden lg:flex items-center gap-1 list-none p-0 m-0", children: NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => handleNavClick(link.id),
                    "data-ocid": `navbar.link.${link.id}`,
                    className: [
                      "relative px-3 py-1.5 text-sm font-medium rounded-md transition-smooth",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
                      isActive ? `${accentTextClass} font-semibold` : "text-foreground/70 hover:text-foreground"
                    ].join(" "),
                    "aria-current": isActive ? "page" : void 0,
                    children: [
                      t(link.labelKey),
                      isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: [
                            "absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 w-4 rounded-full",
                            accentBgClass
                          ].join(" "),
                          "aria-hidden": "true"
                        }
                      )
                    ]
                  }
                ) }, link.id);
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden lg:flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", ref: langDropdownRef, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => setLangOpen((o) => !o),
                      "data-ocid": "navbar.lang_select",
                      "aria-haspopup": "true",
                      "aria-expanded": langOpen,
                      "aria-label": `Language: ${currentLang.label}. Change language`,
                      className: "flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-white/10 bg-white/5 hover:bg-white/10 text-foreground/80 hover:text-foreground text-xs font-medium transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(IconGlobe, { className: "w-3.5 h-3.5 shrink-0" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: currentLang.flag }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          IconChevronDown,
                          {
                            className: `w-3 h-3 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`
                          }
                        )
                      ]
                    }
                  ),
                  langOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      "data-ocid": "navbar.lang_dropdown",
                      className: "absolute right-0 mt-2 w-40 rounded-xl border border-white/10 bg-black/80 backdrop-blur-xl shadow-xl shadow-black/40 overflow-hidden z-50 py-1",
                      children: LANGUAGES.map((lang) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          "data-ocid": `navbar.lang.${lang.code}`,
                          onClick: () => {
                            setLanguage(lang.code);
                            setLangOpen(false);
                          },
                          className: [
                            "w-full text-left px-4 py-2 text-sm transition-smooth flex items-center justify-between",
                            language === lang.code ? `${accentTextClass} bg-white/10` : "text-foreground/70 hover:text-foreground hover:bg-white/5"
                          ].join(" "),
                          "aria-label": `Set language to ${lang.label}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: lang.label }),
                            language === lang.code && /* @__PURE__ */ jsxRuntimeExports.jsx(IconCheck, { className: "w-3.5 h-3.5 shrink-0" })
                          ]
                        },
                        lang.code
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-px h-5 bg-white/10", "aria-hidden": "true" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { className: "flex items-center gap-1 border-none p-0 m-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { className: "sr-only", children: "Color theme" }),
                  COLOR_SWATCHES.map(({ theme, hex, label }) => {
                    const isActive = colorTheme === theme;
                    return /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setColorTheme(theme),
                        "data-ocid": `navbar.color.${theme}`,
                        "aria-label": `Set ${label} theme${isActive ? " (active)" : ""}`,
                        "aria-pressed": isActive,
                        className: [
                          "w-5 h-5 rounded-full transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
                          isActive ? `ring-2 ring-offset-1 ring-offset-transparent shadow-md ${accentGlowClass}` : "hover:scale-110 opacity-70 hover:opacity-100"
                        ].join(" "),
                        style: { backgroundColor: hex }
                      },
                      theme
                    );
                  })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-px h-5 bg-white/10", "aria-hidden": "true" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: toggleDarkMode,
                    "data-ocid": "navbar.theme_toggle",
                    "aria-label": darkMode === "dark" ? "Switch to light mode" : "Switch to dark mode",
                    "aria-pressed": darkMode === "light",
                    className: "relative w-9 h-9 flex items-center justify-center rounded-md border border-white/10 bg-white/5 hover:bg-white/10 text-foreground/80 hover:text-foreground transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 overflow-hidden",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `absolute inset-0 flex items-center justify-center transition-all duration-300 ${darkMode === "dark" ? "opacity-100 rotate-0" : "opacity-0 rotate-90"}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconMoon, { className: "w-4 h-4" })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `absolute inset-0 flex items-center justify-center transition-all duration-300 ${darkMode === "light" ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconSun, { className: "w-4 h-4" })
                        }
                      )
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "lg:hidden w-9 h-9 flex items-center justify-center rounded-md border border-white/10 bg-white/5 hover:bg-white/10 text-foreground/80 hover:text-foreground transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
                  onClick: () => setMobileOpen(true),
                  "aria-label": "Open navigation menu",
                  "aria-expanded": mobileOpen,
                  "aria-controls": "mobile-menu",
                  "data-ocid": "navbar.mobile_open",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconMenu, { className: "w-5 h-5" })
                }
              )
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        id: "mobile-menu",
        ref: mobileMenuRef,
        "aria-label": "Mobile navigation menu",
        "data-ocid": "navbar.mobile_menu",
        className: [
          "fixed inset-0 z-50 flex flex-col lg:hidden",
          "bg-black/95 backdrop-blur-2xl",
          "transition-all duration-300",
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        ].join(" "),
        "aria-hidden": !mobileOpen,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-6 h-16 border-b border-white/10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-base text-foreground/90", children: "Hassan Majid" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setMobileOpen(false),
                "aria-label": "Close navigation menu",
                "data-ocid": "navbar.mobile_close",
                className: "w-9 h-9 flex items-center justify-center rounded-md border border-white/10 bg-white/5 text-foreground/80 hover:text-foreground transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconClose, { className: "w-5 h-5" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "nav",
            {
              className: "flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-2",
              "aria-label": "Mobile page sections",
              dir: isRTL ? "rtl" : "ltr",
              children: NAV_LINKS.map((link, i) => {
                const isActive = activeSection === link.id;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => handleNavClick(link.id),
                    "data-ocid": `navbar.mobile_link.${link.id}`,
                    "aria-current": isActive ? "page" : void 0,
                    style: { transitionDelay: mobileOpen ? `${i * 40}ms` : "0ms" },
                    className: [
                      "w-full text-left px-4 py-3 rounded-xl text-lg font-medium transition-smooth",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
                      "flex items-center justify-between",
                      isActive ? `${accentTextClass} bg-white/5` : "text-foreground/70 hover:text-foreground hover:bg-white/5"
                    ].join(" "),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t(link.labelKey) }),
                      isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `w-1.5 h-1.5 rounded-full ${accentBgClass}`,
                          "aria-hidden": "true"
                        }
                      )
                    ]
                  },
                  link.id
                );
              })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-6 border-t border-white/10 space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { className: "border-none p-0 m-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { className: "text-xs text-foreground/40 uppercase tracking-wider mb-2.5 font-medium", children: "Language" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: LANGUAGES.map((lang) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setLanguage(lang.code),
                  "data-ocid": `navbar.mobile_lang.${lang.code}`,
                  "aria-pressed": language === lang.code,
                  "aria-label": `Set language to ${lang.label}`,
                  className: [
                    "px-3 py-1.5 text-xs rounded-lg border transition-smooth",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 font-medium",
                    language === lang.code ? `${accentTextClass} border-current bg-white/10` : "text-foreground/60 border-white/10 bg-white/5 hover:bg-white/10"
                  ].join(" "),
                  children: lang.flag
                },
                lang.code
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { className: "border-none p-0 m-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { className: "text-xs text-foreground/40 uppercase tracking-wider mb-2.5 font-medium", children: "Color Theme" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3", children: COLOR_SWATCHES.map(({ theme, hex, label }) => {
                const isActive = colorTheme === theme;
                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setColorTheme(theme),
                    "data-ocid": `navbar.mobile_color.${theme}`,
                    "aria-label": `Set ${label} theme${isActive ? " (active)" : ""}`,
                    "aria-pressed": isActive,
                    className: [
                      "w-7 h-7 rounded-full transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
                      isActive ? `ring-2 ring-offset-2 ring-offset-black shadow-lg ${accentGlowClass}` : "opacity-70 hover:opacity-100 hover:scale-110"
                    ].join(" "),
                    style: { backgroundColor: hex }
                  },
                  theme
                );
              }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-foreground/40 uppercase tracking-wider font-medium", children: darkMode === "dark" ? "Dark Mode" : "Light Mode" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: toggleDarkMode,
                  "data-ocid": "navbar.mobile_theme_toggle",
                  "aria-label": darkMode === "dark" ? "Switch to light mode" : "Switch to dark mode",
                  "aria-pressed": darkMode === "light",
                  className: [
                    "relative w-12 h-6 rounded-full border transition-smooth",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
                    darkMode === "dark" ? "bg-white/5 border-white/20" : `${accentBgClass} border-transparent`
                  ].join(" "),
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: [
                        "absolute top-0.5 w-5 h-5 rounded-full bg-white shadow flex items-center justify-center transition-all duration-300",
                        darkMode === "light" ? "left-6" : "left-0.5"
                      ].join(" "),
                      children: darkMode === "dark" ? /* @__PURE__ */ jsxRuntimeExports.jsx(IconMoon, { className: "w-3 h-3 text-black" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(IconSun, { className: "w-3 h-3 text-black" })
                    }
                  )
                }
              )
            ] })
          ] })
        ]
      }
    )
  ] });
}
export {
  Navbar as default
};
