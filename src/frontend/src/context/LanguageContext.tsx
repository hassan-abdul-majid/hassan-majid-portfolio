import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { translations } from "../utils/translations";

export type Language = "en" | "zh" | "ar" | "ur" | "tr";

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const RTL_LANGS: Language[] = ["ar", "ur"];

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const stored = localStorage.getItem("hm-lang");
    return (stored as Language) ?? "en";
  });

  const isRTL = RTL_LANGS.includes(language);

  useEffect(() => {
    document.documentElement.setAttribute("lang", language);
    document.documentElement.setAttribute("dir", isRTL ? "rtl" : "ltr");
    localStorage.setItem("hm-lang", language);
  }, [language, isRTL]);

  const setLanguage = (lang: Language) => setLanguageState(lang);

  const t = useCallback(
    (key: string): string => {
      const langDict = translations[language] ?? translations.en;
      const keys = key.split(".");
      // biome-ignore lint/suspicious/noExplicitAny: nested key traversal
      let val: any = langDict;
      for (const k of keys) {
        val = val?.[k];
      }
      if (typeof val === "string") return val;
      // fallback to en
      // biome-ignore lint/suspicious/noExplicitAny: nested key traversal
      let enVal: any = translations.en;
      for (const k of keys) {
        enVal = enVal?.[k];
      }
      return typeof enVal === "string" ? enVal : key;
    },
    [language],
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
