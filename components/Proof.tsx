"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Section from "./Section";

// PROOF — a real client quote. It stays in French (the client's own words) in
// every language.
export default function Proof() {
  const { t } = useLanguage();

  return (
    <Section id="proof" number="04" label={t.proof.label}>
      <figure className="m-0">
        <blockquote lang="fr" dir="ltr" className="m-0 max-w-[32ch] font-serif text-[24px] leading-[1.35] md:text-[34px]">
          {t.proof.quote}
        </blockquote>
        <figcaption className="mt-5 text-[16px] text-muted">
          <b className="font-medium text-ink">{t.proof.who}</b>, {t.proof.whoNote}
          <br />
          {t.proof.work}
        </figcaption>
      </figure>
    </Section>
  );
}
