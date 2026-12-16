"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";

// PROOF — a real client quote, full width on the dark color (it turns light
// in dark mode). It breaks the rhythm of the page on purpose, right after the
// work it backs up. The quote stays in French (the client's own words).
export default function Proof() {
  const { t } = useLanguage();

  return (
    <section id="proof" aria-label={t.proof.label} className="proof">
      <figure className="wrap my-0 grid justify-items-center py-16 text-center md:py-24">
        <span aria-hidden className="font-serif text-[64px] leading-[0.6] opacity-40 md:text-[88px]">“</span>
        <blockquote lang="fr" dir="ltr" className="m-0 mt-4 max-w-[26ch] font-serif text-[26px] leading-[1.3] md:text-[42px]">
          {t.proof.quote.replace(/^«\s*|\s*»$/g, "")}
        </blockquote>
        <figcaption className="mt-8 text-[15px] md:text-[16px]">
          <b className="font-medium">{t.proof.who}</b>
          <span className="proof-dim">, {t.proof.whoNote}</span>
          <span className="proof-dim mt-1 block">{t.proof.work}</span>
        </figcaption>
      </figure>
    </section>
  );
}
