"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import SystemMap from "./SystemMap";
import WhatsAppButton, { WhatsAppIcon, hasWhatsApp } from "./WhatsAppButton";

// First view of the site.
//   Left  = who I am (headline + one paragraph), the two buttons (WhatsApp
//           first: it is the main action of the site), three facts
//           (plain text in one wrapping row, no icons).
//   Right = the arch with the system map (components/SystemMap.tsx).
// On phones and tablets the two parts stack: text first, then the arch.
//
// The hero has NO bottom padding on purpose: the arch stands directly on the
// deep green Services band that follows it.

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="scroll-mt-20 pt-10 md:pt-12">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        {/* Text side. On large screens it is centered next to the arch. */}
        <div>
          <h1 className="max-w-[22ch] text-balance text-[clamp(1.75rem,3.4vw,2.5rem)]">
            {t.hero.title}
          </h1>

          <p className="mt-6 max-w-[34em] text-pretty text-[19px] text-muted">
            {t.hero.sub}
          </p>

          {/* On phones both buttons are full width, stacked: bigger to tap,
              and the long WhatsApp label stays on one line even in French.
              From sm (640px) up they sit side by side at their natural width. */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <WhatsAppButton className="btn btn-cta whitespace-nowrap px-4 sm:px-[22px]">
              {/* No number set: the button goes to the form, so it must not
                  say "WhatsApp". It shows the plain "Contact" label instead. */}
              {hasWhatsApp && <WhatsAppIcon />}
              {hasWhatsApp ? t.hero.ctaPrimary : t.nav.contact}
            </WhatsAppButton>
            <a href="#projects" className="btn btn-ghost">
              {t.hero.ctaSecondary}
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-2 text-[15px] text-muted">
            {t.hero.meta.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>

        {/* Arch side: the system map. The arch stands on the green
            Services band that comes right after the hero. */}
        <SystemMap />
      </div>
    </section>
  );
}
