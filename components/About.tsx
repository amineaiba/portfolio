"use client";

import { siteConfig } from "@/lib/siteConfig";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Section from "./Section";

// ABOUT — two short paragraphs and one quiet line of tools.
export default function About() {
  const { t } = useLanguage();

  return (
    <Section id="about" number="05" label={t.about.label} title={t.about.heading}>
      <div className="mt-8 grid max-w-[62ch] gap-[18px] text-[17px] md:text-[18px]">
        {t.about.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <p className="mt-7 max-w-[62ch] border-t border-line pt-[18px] text-[16px] text-muted">
        <b className="font-medium text-ink">{t.about.toolsLabel}</b>{" "}
        <span dir="ltr">{siteConfig.tools}</span>
      </p>
    </Section>
  );
}
