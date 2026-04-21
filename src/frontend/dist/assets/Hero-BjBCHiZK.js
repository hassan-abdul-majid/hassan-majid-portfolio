import { a as useLanguage, r as reactExports, j as jsxRuntimeExports } from "./index-n2gVTdFd.js";
import { B as Button } from "./Button-IhPkgZ1W.js";
import { s as smoothScroll } from "./helpers-Dljt1Oh_.js";
const EXPERTISE = ["React.js", "TypeScript", "Tailwind CSS", "UI/UX Design"];
const PARTICLES = Array.from({ length: 32 }, (_, i) => ({
  id: i,
  x: (i * 31 + 7) % 100,
  y: (i * 47 + 13) % 100,
  size: i * 17 % 3 + 1.5,
  dur: i * 11 % 8 + 4,
  delay: i * 0.4 % 5
}));
const SHAPES = [
  {
    id: "sh0",
    w: 80,
    h: 80,
    top: "15%",
    left: "8%",
    rx: 16,
    rotate: 30,
    dur: 6,
    delay: 0
  },
  {
    id: "sh1",
    w: 56,
    h: 56,
    top: "25%",
    right: "10%",
    rx: 8,
    rotate: -20,
    dur: 8,
    delay: 1.5
  },
  {
    id: "sh2",
    w: 40,
    h: 40,
    bottom: "30%",
    left: "12%",
    rx: 50,
    rotate: 45,
    dur: 5,
    delay: 0.8
  },
  {
    id: "sh3",
    w: 64,
    h: 64,
    bottom: "20%",
    right: "8%",
    rx: 12,
    rotate: 15,
    dur: 7,
    delay: 2
  },
  {
    id: "sh4",
    w: 30,
    h: 30,
    top: "50%",
    left: "3%",
    rx: 6,
    rotate: 60,
    dur: 9,
    delay: 3
  },
  {
    id: "sh5",
    w: 48,
    h: 48,
    top: "10%",
    left: "55%",
    rx: 50,
    rotate: 0,
    dur: 6.5,
    delay: 1
  }
];
function Hero() {
  const { t } = useLanguage();
  const [typedText, setTypedText] = reactExports.useState("");
  const [expertiseIdx, setExpertiseIdx] = reactExports.useState(0);
  const [isDeleting, setIsDeleting] = reactExports.useState(false);
  const timeoutRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const current = EXPERTISE[expertiseIdx];
    const typingSpeed = isDeleting ? 60 : 110;
    if (!isDeleting && typedText === current) {
      timeoutRef.current = setTimeout(() => setIsDeleting(true), 1800);
      return;
    }
    if (isDeleting && typedText === "") {
      setIsDeleting(false);
      setExpertiseIdx((prev) => (prev + 1) % EXPERTISE.length);
      return;
    }
    timeoutRef.current = setTimeout(() => {
      setTypedText(
        (prev) => isDeleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1)
      );
    }, typingSpeed);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [typedText, isDeleting, expertiseIdx]);
  const handleCTAPrimary = () => smoothScroll("projects");
  const handleCTASecondary = () => smoothScroll("contact");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      id: "home",
      "aria-label": "hero",
      className: "relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0f172a]",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "aria-hidden": "true",
            className: "pointer-events-none absolute inset-0 opacity-10",
            style: {
              backgroundImage: "linear-gradient(var(--color-accent,#38bdf8) 1px, transparent 1px), linear-gradient(90deg, var(--color-accent,#38bdf8) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
              maskImage: "radial-gradient(ellipse 70% 60% at 50% 50%, black 30%, transparent 100%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "aria-hidden": "true",
            className: "pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-20",
            style: {
              background: "radial-gradient(circle, var(--color-glow,#38bdf8) 0%, transparent 70%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "svg",
          {
            "aria-hidden": "true",
            className: "pointer-events-none absolute inset-0 w-full h-full",
            children: PARTICLES.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "circle",
              {
                cx: `${p.x}%`,
                cy: `${p.y}%`,
                r: p.size,
                fill: "var(--color-accent,#38bdf8)",
                opacity: 0.25,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "animate",
                    {
                      attributeName: "cy",
                      values: `${p.y}%;${p.y - 4}%;${p.y}%`,
                      dur: `${p.dur}s`,
                      begin: `${p.delay}s`,
                      repeatCount: "indefinite"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "animate",
                    {
                      attributeName: "opacity",
                      values: "0.1;0.4;0.1",
                      dur: `${p.dur * 1.2}s`,
                      begin: `${p.delay}s`,
                      repeatCount: "indefinite"
                    }
                  )
                ]
              },
              p.id
            ))
          }
        ),
        SHAPES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "aria-hidden": "true",
            className: "pointer-events-none absolute border border-[var(--color-accent,#38bdf8)]/20",
            style: {
              width: s.w,
              height: s.h,
              top: "top" in s ? s.top : void 0,
              left: "left" in s ? s.left : void 0,
              right: "right" in s ? s.right : void 0,
              bottom: "bottom" in s ? s.bottom : void 0,
              borderRadius: s.rx,
              animation: `float ${s.dur}s ease-in-out ${s.delay}s infinite`,
              transform: `rotate(${s.rotate}deg)`,
              background: "linear-gradient(135deg, rgba(56,189,248,0.03), transparent)"
            }
          },
          s.id
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-aos": "fade-down",
              "data-aos-delay": "0",
              className: "mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--color-accent,#38bdf8)]/30 bg-[var(--color-accent,#38bdf8)]/10 text-[var(--color-accent,#38bdf8)] text-sm font-medium",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-[var(--color-glow,#22c55e)] animate-pulse" }),
                "Available for hire"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              "data-aos": "fade-up",
              "data-aos-delay": "100",
              className: "text-[#e2e8f0]/70 text-lg md:text-xl mb-2 font-body",
              children: t("hero.greeting")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              "data-aos": "fade-up",
              "data-aos-delay": "200",
              className: "font-display font-black text-5xl md:text-7xl lg:text-8xl leading-tight mb-4",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "bg-clip-text text-transparent",
                  style: {
                    backgroundImage: "linear-gradient(135deg, #e2e8f0 0%, var(--color-accent,#38bdf8) 50%, var(--color-glow,#22c55e) 100%)"
                  },
                  children: "Hassan Majid"
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              "data-aos": "fade-up",
              "data-aos-delay": "300",
              className: "font-display text-2xl md:text-3xl font-semibold text-[#e2e8f0]/80 mb-4",
              children: t("hero.title")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-aos": "fade-up",
              "data-aos-delay": "400",
              className: "h-10 flex items-center justify-center mb-8",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-base md:text-lg text-[#e2e8f0]/60 font-body", children: [
                  "Expert in",
                  " "
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: "ml-2 text-base md:text-lg font-semibold font-mono",
                    style: { color: "var(--color-accent,#22c55e)" },
                    "aria-live": "polite",
                    children: [
                      typedText,
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-pulse", children: "|" })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-aos": "fade-up",
              "data-aos-delay": "500",
              className: "flex flex-wrap gap-4 justify-center mb-8",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "primary",
                    size: "lg",
                    onClick: handleCTAPrimary,
                    ariaLabel: "View my projects",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "svg",
                        {
                          width: "18",
                          height: "18",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "2",
                          "aria-hidden": "true",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "3" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-ocid": "hero.primary_button", children: t("hero.cta_primary") })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "secondary",
                    size: "lg",
                    onClick: handleCTASecondary,
                    ariaLabel: "Contact me",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "svg",
                        {
                          width: "18",
                          height: "18",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "2",
                          "aria-hidden": "true",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-ocid": "hero.secondary_button", children: t("hero.cta_secondary") })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "ghost",
                    size: "lg",
                    href: "#resume",
                    ariaLabel: "Download resume",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "svg",
                        {
                          width: "18",
                          height: "18",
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
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-ocid": "hero.download_button", children: "Resume" })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-aos": "fade-up",
              "data-aos-delay": "600",
              className: "flex items-center gap-5 mb-16",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: "https://github.com/hassanmajid",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "aria-label": "GitHub profile",
                    "data-ocid": "hero.github_link",
                    className: "w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-[#e2e8f0]/60 hover:text-[var(--color-accent,#38bdf8)] hover:border-[var(--color-accent,#38bdf8)]/60 hover:bg-[var(--color-accent,#38bdf8)]/10 transition-smooth",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "GitHub" }),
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
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: "https://linkedin.com/in/hassanmajid",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "aria-label": "LinkedIn profile",
                    "data-ocid": "hero.linkedin_link",
                    className: "w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-[#e2e8f0]/60 hover:text-[var(--color-accent,#38bdf8)] hover:border-[var(--color-accent,#38bdf8)]/60 hover:bg-[var(--color-accent,#38bdf8)]/10 transition-smooth",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "LinkedIn" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "svg",
                        {
                          width: "18",
                          height: "18",
                          viewBox: "0 0 24 24",
                          fill: "currentColor",
                          "aria-hidden": "true",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" })
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: "https://twitter.com/hassanmajid",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "aria-label": "Twitter / X profile",
                    "data-ocid": "hero.twitter_link",
                    className: "w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-[#e2e8f0]/60 hover:text-[var(--color-accent,#38bdf8)] hover:border-[var(--color-accent,#38bdf8)]/60 hover:bg-[var(--color-accent,#38bdf8)]/10 transition-smooth",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Twitter / X" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "svg",
                        {
                          width: "18",
                          height: "18",
                          viewBox: "0 0 24 24",
                          fill: "currentColor",
                          "aria-hidden": "true",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.26 5.632 5.905-5.632zm-1.161 17.52h1.833L7.084 4.126H5.117z" })
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-8 bg-white/10", "aria-hidden": "true" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#e2e8f0]/40 text-sm font-body", children: "@hassanmajid" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-aos": "fade-up",
            "data-aos-delay": "800",
            className: "absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#e2e8f0]/40 text-xs tracking-widest uppercase font-body", children: "Scroll" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-1 h-2 rounded-full bg-[var(--color-accent,#38bdf8)]",
                  style: { animation: "float 1.5s ease-in-out infinite" }
                }
              ) })
            ]
          }
        )
      ]
    }
  );
}
export {
  Hero as default
};
