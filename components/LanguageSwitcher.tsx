"use client";

import { usePathname } from "next/navigation";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { languageOptions, localePath, stripLang, type Lang } from "@/lib/i18n/languages";

// Language switch (EN / FR / عربي). Each language has its own URL
// (/, /fr, /ar), so the buttons are links to the SAME page in the other
// language: /work/quotify -> /fr/work/quotify. Plain <a> links (not next/link):
// a full page load lets the pre-paint theme script run, so dark mode doesn't
// flash light while the [lang] root layout mounts again. It has two shapes:
//  - Phone: ONE round button that shows the current language. Each tap goes
//    to the next language. Three buttons would not fit beside the Contact
//    button on a small screen.
//  - Wider screens (sm and up): a pill with the three languages side by side.
//    The active one is filled.

// The short text shown on the buttons.
const SHORT_LABEL: Record<Lang, string> = {
  en: "EN",
  fr: "FR",
  ar: "عربي",
};

export default function LanguageSwitcher() {
  const { lang, t } = useLanguage();
  // The current page without its language prefix, like "/work/quotify".
  const path = stripLang(usePathname());
  const hrefFor = (code: Lang) => localePath(code, path);

  // Phone button: find the current language in the list and move to the next
  // one. `%` wraps around, so after the last language we go back to the first.
  const currentIndex = languageOptions.findIndex((o) => o.code === lang);
  const next = languageOptions[(currentIndex + 1) % languageOptions.length];

  return (
    <>
      {/* Phone: one button. */}
      <a
        href={hrefFor(next.code)}
        hrefLang={next.code}
        aria-label={`${SHORT_LABEL[lang]}, ${t.controls.changeLanguage}`}
        title={t.controls.changeLanguage}
        className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-transparent text-sm font-medium text-ink transition-colors duration-150 hover:bg-panel sm:hidden"
      >
        {/* Arabic uses one letter here so it fits in the circle. */}
        {lang === "ar" ? "ع" : SHORT_LABEL[lang]}
      </a>

      {/* Wider screens: three buttons in a pill. */}
      <div
        // `ring-1 ring-inset` draws the outline INSIDE the box (a border would
        // add 2px), so the pill is 44px tall like the theme button.
        className="hidden shrink-0 rounded-full ring-1 ring-inset ring-line sm:flex"
        role="group"
        aria-label={t.controls.changeLanguage}
      >
        {languageOptions.map((option) => {
          const active = option.code === lang;
          return (
            <a
              key={option.code}
              href={hrefFor(option.code)}
              hrefLang={option.code}
              aria-current={active ? "page" : undefined}
              title={option.label}
              lang={option.code}
              className={`grid h-11 min-w-[44px] place-items-center rounded-full px-2.5 text-sm transition-colors duration-150 ${
                active
                  ? "bg-ink font-medium text-on-cta"
                  : "text-muted hover:text-ink"
              }`}
            >
              {SHORT_LABEL[option.code]}
            </a>
          );
        })}
      </div>
    </>
  );
}
