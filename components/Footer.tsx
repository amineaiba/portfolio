"use client";

import { siteConfig } from "@/lib/siteConfig";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

// Footer: name + role, socials, copyright. A social with an empty link in
// lib/siteConfig.ts is hidden (Discord has no link, so it shows as text).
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
          <li>
            {siteConfig.links.discordId ? (
              <a className="link" href={`https://discord.com/users/${siteConfig.links.discordId}`} target="_blank" rel="noopener noreferrer">
                Discord
              </a>
            ) : (
              <>Discord: <span className="text-ink">{siteConfig.links.discord}</span></>
            )}
          </li>
          {siteConfig.links.telegram && (
            <li><a className="link" href={siteConfig.links.telegram} target="_blank" rel="noopener noreferrer">Telegram</a></li>
          )}
        </ul>
        <div>{t.footer.copy}</div>
      </div>
    </footer>
  );
}
