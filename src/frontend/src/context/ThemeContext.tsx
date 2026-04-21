import { createContext, useContext, useEffect, useState } from "react";

type DarkMode = "dark" | "light";
type ColorTheme = "neon-blue" | "green" | "purple" | "orange";

interface ThemeContextValue {
  darkMode: DarkMode;
  colorTheme: ColorTheme;
  toggleDarkMode: () => void;
  setColorTheme: (theme: ColorTheme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const COLOR_VARS: Record<ColorTheme, { accent: string; glow: string }> = {
  "neon-blue": { accent: "#38bdf8", glow: "#0ea5e9" },
  green: { accent: "#22c55e", glow: "#16a34a" },
  purple: { accent: "#a855f7", glow: "#9333ea" },
  orange: { accent: "#f97316", glow: "#ea580c" },
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [darkMode, setDarkMode] = useState<DarkMode>(() => {
    const stored = localStorage.getItem("hm-theme");
    return (stored as DarkMode) ?? "dark";
  });

  const [colorTheme, setColorThemeState] = useState<ColorTheme>(() => {
    const stored = localStorage.getItem("hm-color-theme");
    return (stored as ColorTheme) ?? "neon-blue";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
    }
    localStorage.setItem("hm-theme", darkMode);
  }, [darkMode]);

  useEffect(() => {
    const root = document.documentElement;
    const vars = COLOR_VARS[colorTheme];
    root.style.setProperty("--color-accent", vars.accent);
    root.style.setProperty("--color-glow", vars.glow);

    // Remove all color theme classes, add current
    for (const t of [
      "neon-blue",
      "green",
      "purple",
      "orange",
    ] as ColorTheme[]) {
      root.classList.remove(`theme-${t}`);
    }
    root.classList.add(`theme-${colorTheme}`);

    localStorage.setItem("hm-color-theme", colorTheme);
  }, [colorTheme]);

  const toggleDarkMode = () =>
    setDarkMode((p) => (p === "dark" ? "light" : "dark"));
  const setColorTheme = (theme: ColorTheme) => setColorThemeState(theme);

  return (
    <ThemeContext.Provider
      value={{ darkMode, colorTheme, toggleDarkMode, setColorTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
