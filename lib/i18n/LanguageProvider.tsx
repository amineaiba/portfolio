"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { dictionaries, type Dictionary, type Lang } from "./dictionaries";

// Language handling for the whole site.
// - The chosen language is saved in localStorage so it sticks.
// - When the language changes we update <html lang> and <html dir> — Arabic
//   uses dir="rtl" so the entire layout flips right-to-left automatically.
// - Components read the current dictionary through the `t` value.

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dictionary; // the active dictionary (already the right language)
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [ready, setReady] = useState(false);

  // On mount, read the saved language (the pre-paint script already set the
  // html attributes; here we sync React's state to match).
  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "fr" || saved === "ar") {
      setLangState(saved);
    }
    setReady(true);
  }, []);

  // Apply language changes to <html> and persist them. Skipped until the read
  // above has run, so the default "en" never overwrites a saved "fr"/"ar".
  useEffect(() => {
    if (!ready) return;
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("lang", lang);
  }, [lang, ready]);

  function setLang(next: Lang) {
    setLangState(next);
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: dictionaries[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

// Hook used by components to read the current language + translations.
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
