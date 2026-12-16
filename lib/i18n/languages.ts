// Small language helpers that are safe to use in the browser. They do not
// import the dictionaries, so the client bundle only gets the current
// language's text (the server passes it to LanguageProvider).

export type Lang = "en" | "fr" | "ar";

export const LANGS: Lang[] = ["en", "fr", "ar"];

// Languages shown in the switcher, with their native names.
export const languageOptions: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "ar", label: "العربية" },
];

export function isLang(value: string): value is Lang {
  return (LANGS as string[]).includes(value);
}

// The URL of a page in a given language. English has no prefix:
//   localePath("fr", "/work/quotify") -> "/fr/work/quotify"
//   localePath("en", "/#work")        -> "/#work"
//   localePath("ar", "/")             -> "/ar"
export function localePath(lang: Lang, path: string): string {
  if (lang === "en") return path;
  if (path === "/") return `/${lang}`;
  if (path.startsWith("/#")) return `/${lang}${path.slice(1)}`;
  return `/${lang}${path}`;
}

// The reverse: removes the language prefix from a URL path.
//   "/fr/work/quotify" -> "/work/quotify", "/ar" -> "/"
export function stripLang(pathname: string): string {
  const rest = pathname.replace(/^\/(en|fr|ar)(?=\/|$)/, "");
  return rest === "" ? "/" : rest;
}
