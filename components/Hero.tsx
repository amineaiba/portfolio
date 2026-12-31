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
    <section id="top" className="pb-8 pt-9 md:pb-20 md:pt-16">
      <div className="wrap grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_280px] md:gap-[clamp(40px,5vw,80px)] lg:grid-cols-[minmax(0,1fr)_380px]">
        <div>
          <h1 className="fade-in mb-6 max-w-[18ch] text-[min(46px,12vw)] leading-[1.02] tracking-[-0.025em] max-sm:rtl:text-[min(40px,10.4vw)] sm:text-[50px] lg:text-[64px] xl:text-[72px]">
            {t.hero.title}
          </h1>
          <p className="fade-in fade-in-2 max-w-[50ch] text-[18px] text-muted md:text-[19px]">
            {t.hero.sub}
          </p>
          <div className="fade-in fade-in-3 mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
            <WhatsAppButton className="btn btn-main max-sm:w-full">
              <WhatsAppIcon />
              {t.hero.ctaPrimary}
            </WhatsAppButton>
            <a href="#work" className="btn btn-line max-sm:w-full">
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>

        {/* Photo + facts. On phones: a medium portrait with the facts
            beside its bottom corner. */}
        <aside className="fade-in fade-in-3 grid grid-cols-[136px_minmax(0,1fr)] items-end gap-[18px] md:grid-cols-1 md:gap-4">
          <Image
            // a new photo needs a new file name, because browsers cache the old one
            src="/images/amine-portrait.webp"
            alt={t.hero.photoAlt}
            width={1600}
            height={2000}
            priority
            quality={90} // the default (75) makes hair and skin look soft
            // the real shown width: the browser multiplies it for sharp (2x, 3x) screens by itself
            sizes="(min-width: 1024px) 380px, (min-width: 768px) 280px, 136px"
            className="aspect-[4/5] w-full rounded-[10px] bg-panel object-cover"
          />
          <ul className="text-[15.5px] leading-[1.7] text-muted md:text-[14.5px] md:leading-[1.6]">
            {t.hero.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
