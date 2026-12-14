"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";

// Footer: a dark green bar with three short lines — a tagline, a note, and the
// copyright. All three come from the translations (`footer` in dictionaries.ts).
export default function Footer() {
  const { t } = useLanguage();

  return (
    // `surface-sea` is for green elements that are not inside <Section tone="sea">.
    <footer className="surface-sea bg-sea-deep text-on-sea-soft">
      {/* On phones, extra bottom padding (pb-28) so the floating WhatsApp
          button never covers the footer text. */}
      <div className="wrap flex flex-wrap gap-x-8 gap-y-2 pb-28 pt-8 text-[15px] md:pb-8">
        <span>{t.footer.tag}</span>
        <span>{t.footer.note}</span>
        <span>{t.footer.copy}</span>
      </div>
    </footer>
  );
}
