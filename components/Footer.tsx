"use client";

import { siteConfig } from "@/lib/siteConfig";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

// Footer: name + role on one side, copyright on the other.
export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-line text-[15px] text-muted">
      {/* On phones, extra bottom padding (pb-28) so the floating WhatsApp
          button never covers the footer text. */}
      <div className="wrap flex flex-wrap justify-between gap-x-10 gap-y-4 pb-28 pt-10 md:pb-14">
        <div>
          <b className="block font-serif text-[19px] font-medium text-ink">{siteConfig.name}</b>
          {t.footer.tag}
        </div>
        <div>{t.footer.copy}</div>
      </div>
    </footer>
  );
}
