"use client";

import { siteConfig } from "@/lib/siteConfig";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Section from "./Section";
import WhatsAppButton, { WhatsAppIcon } from "./WhatsAppButton";

// CONTACT — the dark band that closes the page. WhatsApp first (the big
// button) with an "Available" line on one side, a short list on the other: WhatsApp, email, GitHub. Socials live in the footer.
export default function Contact() {
  const { t } = useLanguage();
  const { links } = siteConfig;

  // Each row: label + value. `href` empty = plain text.
  const rows = [
    { label: t.contact.emailLabel, text: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { label: "GitHub", text: "github.com/amineaiba", href: links.github },
  ];

  return (
    <Section id="contact" className="band max-sm:[&_h2]:text-[44px]" wide title={t.contact.heading}>
      <div className="mt-5 grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="max-w-[40ch] text-[18px] text-muted md:text-[20px]">{t.contact.sub}</p>
          <WhatsAppButton className="btn btn-main mt-8 max-sm:w-full">
            <WhatsAppIcon />
            {t.hero.ctaPrimary}
          </WhatsAppButton>
          <p className="mt-5 flex items-center gap-2.5 text-[15px] text-muted">
            <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: "var(--wa)" }} />
            {t.contact.available}
          </p>
        </div>

        <dl className="border-t border-ink">
          <Row label={t.contact.whatsappLabel}>
            <WhatsAppButton className="link">
              <span dir="ltr">{siteConfig.whatsappDisplay}</span>
            </WhatsAppButton>
          </Row>
          {rows.map((row) => (
            <Row key={row.label} label={row.label}>
              {row.href ? (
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
      </div>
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
