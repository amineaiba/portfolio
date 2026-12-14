"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import WhatsAppButton, { WhatsAppIcon } from "./WhatsAppButton";

// HERO — the first screen: headline, one line about what I do, the WhatsApp
// button, and my photo with three short facts under it.
// The text fades in once on load (`fade-in`, see globals.css).
export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="pb-16 pt-12 md:pb-28 md:pt-20">
      <div className="wrap grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_300px] md:gap-[clamp(48px,7vw,112px)]">
        <div>
          <h1 className="fade-in mb-6 max-w-[16ch] text-[38px] leading-[1.06] tracking-[-0.025em] sm:text-[48px] lg:text-[62px]">
            {t.hero.title}
          </h1>
          <p className="fade-in fade-in-2 max-w-[50ch] text-[18px] text-muted md:text-[19px]">
            {t.hero.sub}
          </p>
          <div className="fade-in fade-in-3 mt-9 flex flex-wrap items-center gap-4">
            <WhatsAppButton className="btn btn-main max-sm:w-full">
              <WhatsAppIcon />
              {t.hero.ctaPrimary}
            </WhatsAppButton>
            <a href="#work" className="btn btn-line max-sm:w-full">
              {t.hero.ctaSecondary} <span className="arrow" aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>

        {/* Photo + facts. On phones the photo is a small square beside the facts. */}
        <aside className="fade-in fade-in-3 grid max-w-[460px] grid-cols-[96px_1fr] items-center gap-4 md:max-w-none md:grid-cols-1">
          <Image
            src="/images/amine.webp"
            alt={t.hero.photoAlt}
            width={720}
            height={901}
            priority
            sizes="(min-width: 768px) 300px, 96px"
            className="aspect-square w-full rounded-[10px] bg-panel object-cover object-[center_20%] md:aspect-[4/5]"
          />
          <ul className="text-[14.5px] leading-[1.6] text-muted">
            {t.hero.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
