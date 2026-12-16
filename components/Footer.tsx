"use client";

import { siteConfig } from "@/lib/siteConfig";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

// Footer: name + role, socials, copyright.
export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-line text-[15px] text-muted">
      {/* On phones, extra bottom padding (pb-28) so the floating WhatsApp
          button never covers the footer text. */}
      <div className="wrap flex flex-wrap justify-between md:items-center gap-x-10 gap-y-4 pb-28 pt-10 md:pb-14">
        <div>
          <b className="block font-serif text-[19px] font-medium text-ink">{siteConfig.name}</b>
          {t.footer.tag}
        </div>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2" dir="ltr">
          <li><a className="link" href={siteConfig.links.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
        </ul>
        <div>{t.footer.copy}</div>
      </div>
    </footer>
  );
}
