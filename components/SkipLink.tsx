"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";

// SKIP LINK — accessibility. A keyboard user presses Tab once and sees
// "Skip to content". Enter jumps past the nav straight to the main content.
// It is invisible (sr-only) until it gets keyboard focus.
// It is a client component because the text depends on the chosen language.
export default function SkipLink() {
  const { t } = useLanguage();

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-on-ink focus:no-underline"
    >
      {t.controls.skip}
    </a>
  );
}
