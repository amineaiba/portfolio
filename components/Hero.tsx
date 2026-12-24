"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import WhatsAppButton, { WhatsAppIcon } from "./WhatsAppButton";

// HERO — the first screen: headline, one line about what I do, the WhatsApp
// button, and my photo with short facts under it.
// The text fades in once on load (`fade-in`, see globals.css).
export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="pb-12 pt-10 md:pb-20 md:pt-16">
      <div className="wrap grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_280px] md:gap-[clamp(40px,5vw,80px)] lg:grid-cols-[minmax(0,1fr)_380px]">
        <div>
          <h1 className="fade-in mb-6 max-w-[18ch] text-[40px] leading-[1.04] tracking-[-0.025em] sm:text-[50px] lg:text-[64px] xl:text-[72px]">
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
              {t.hero.ctaSecondary}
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
            quality={90} // the default (75) makes hair and skin look soft
            // about 1.5x the shown size: the browser gets a bigger file, so the photo stays sharp
            sizes="(min-width: 1024px) 600px, (min-width: 768px) 450px, 150px"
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
