"use client";

import { siteConfig } from "@/lib/siteConfig";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Section from "./Section";
import WhatsAppButton, { WhatsAppIcon } from "./WhatsAppButton";

// CONTACT — WhatsApp first (the big button), an "Available" line, then a
// simple list: WhatsApp, email, GitHub and socials. An empty social link in
// lib/siteConfig.ts shows "Soon".
export default function Contact() {
  const { t } = useLanguage();
  const { links } = siteConfig;

  // Each row: label + value. `href` empty = plain text.
  const rows = [
    { label: t.contact.emailLabel, text: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { label: "GitHub", text: "github.com/amineaiba", href: links.github },
    { label: "Instagram", text: "@amine__aiba", href: links.instagram },
    { label: "Discord", text: links.discord, href: "" },
    { label: "Telegram", text: links.telegram, href: links.telegram },
  ];

  return (
    <Section id="contact" number="07" label={t.contact.label} title={t.contact.heading}>
      <p className="mt-4 max-w-[56ch] text-[18px] text-muted">{t.contact.sub}</p>

      <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
        <WhatsAppButton className="btn btn-main max-sm:w-full">
          <WhatsAppIcon />
          {t.hero.ctaPrimary}
        </WhatsAppButton>
        <p className="inline-flex items-center gap-2.5 text-[15px] text-muted">
          <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: "var(--wa)" }} />
          {t.contact.available}
        </p>
      </div>

      <dl className="mt-10 max-w-[760px] border-t border-ink">
        <Row label={t.contact.whatsappLabel}>
          <WhatsAppButton className="link">
            <span dir="ltr">{siteConfig.whatsappDisplay}</span>
          </WhatsAppButton>
        </Row>
        {rows.map((row) => (
          <Row key={row.label} label={row.label}>
            {!row.text ? (
              <span className="inline-flex min-h-[44px] items-center text-[15px] text-muted">{t.contact.soon}</span>
            ) : row.href ? (
              <a
                className="link"
                href={row.href}
                dir="ltr"
                {...(row.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {row.text}
              </a>
            ) : (
              <span dir="ltr" className="inline-flex min-h-[44px] items-center font-medium">
                {row.text}
              </span>
            )}
          </Row>
        ))}
      </dl>
    </Section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-line py-1">
      <dt className="text-muted">{label}</dt>
      <dd className="m-0 min-w-0 truncate">{children}</dd>
    </div>
  );
}
