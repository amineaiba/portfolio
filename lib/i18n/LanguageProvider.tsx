"use client";

import { createContext, useContext } from "react";
import type { Dictionary } from "./dictionaries";
import type { Lang } from "./languages";

// Language handling for the whole site.
// - The language comes from the URL: / (English), /fr, /ar. The server
//   renders each page in its language, with the right <html lang> and dir.
// - The layout passes ONLY that language's dictionary here, so the browser
//   does not download the other two.
// - Components read the current dictionary through the `t` value.
// - To change language, the switcher links to the same page in the other
//   language (see components/LanguageSwitcher.tsx).

type LanguageContextValue = {
  lang: Lang;
  t: Dictionary; // the active dictionary (already the right language)
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  lang,
  t,
  children,
}: {
  lang: Lang;
  t: Dictionary;
  children: React.ReactNode;
}) {
  return <LanguageContext.Provider value={{ lang, t }}>{children}</LanguageContext.Provider>;
}

// Hook used by components to read the current language + translations.
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
