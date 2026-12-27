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

        {/* Photo + facts. On phones the photo runs from edge to edge (the
            negative margin cancels the page padding), like the project
            pictures, and the facts sit on one line under it. */}
        <aside className="fade-in fade-in-3 -mx-5 grid gap-3.5 sm:-mx-8 md:mx-0 md:gap-4">
          <Image
            src="/images/amine.webp"
            alt={t.hero.photoAlt}
            width={720}
            height={901}
            priority
            quality={90} // the default (75) makes hair and skin look soft
            // about 1.5x the shown size: the browser gets a bigger file, so the photo stays sharp
            sizes="(min-width: 1024px) 600px, (min-width: 768px) 450px, 100vw"
            className="aspect-square w-full bg-panel object-cover object-[center_5%] sm:aspect-[4/3] md:object-[center_20%] md:aspect-[4/5] md:rounded-[10px]"
          />
          <ul className="flex flex-wrap justify-between gap-x-4 px-5 text-[14.5px] leading-[1.6] text-muted sm:px-8 md:block md:px-0">
            {t.hero.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
