"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { languageOptions, type Lang } from "@/lib/i18n/dictionaries";

// Language switch (EN / FR / عربي). It has two shapes:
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
  const { lang, setLang, t } = useLanguage();

  // Phone button: find the current language in the list and move to the next
  // one. `%` wraps around, so after the last language we go back to the first.
  function goToNextLanguage() {
    const currentIndex = languageOptions.findIndex((o) => o.code === lang);
    const next = languageOptions[(currentIndex + 1) % languageOptions.length];
    setLang(next.code);
  }

  return (
    <>
      {/* Phone: one button. */}
      <button
        type="button"
        onClick={goToNextLanguage}
        aria-label={t.controls.changeLanguage}
        title={t.controls.changeLanguage}
        className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-sm font-medium text-ink transition-colors duration-150 hover:bg-shade sm:hidden"
      >
        {/* Arabic uses one letter here so it fits in the circle. */}
        {lang === "ar" ? "ع" : SHORT_LABEL[lang]}
      </button>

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
            <button
              key={option.code}
              type="button"
              onClick={() => setLang(option.code)}
              aria-pressed={active}
              title={option.label}
              lang={option.code}
              className={`h-11 min-w-[44px] rounded-full px-2.5 text-sm transition-colors duration-150 ${
                active
                  ? "bg-ink font-medium text-on-ink"
                  : "text-muted hover:text-ink"
              }`}
            >
              {SHORT_LABEL[option.code]}
            </button>
          );
        })}
      </div>
    </>
  );
}
