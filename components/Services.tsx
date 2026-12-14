"use client";

import Section from "./Section";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

// SERVICES — the deep green band. A heading, one line of intro, then a tile grid:
// the AI tile first (full width, bigger heading), then one tile per service.
// All text comes from the translations (t.services).
export default function Services() {
  const { t } = useLanguage();

  return (
    <Section id="services" tone="sea">
      <h2 className="section-title max-w-[18ch]">{t.services.heading}</h2>
      <p className="mt-4 max-w-[34em] text-[19px] text-on-sea-soft">
        {t.services.sub}
      </p>

      {/* 1 column on phone, 2 columns from md up (2 x 2 for the four services).
          The joints come from `tiles`. */}
      <div className="tiles tiles-sea mt-12 grid-cols-1 md:grid-cols-2">
        {/* AI tile: full width, a darker green, and a bigger heading than the others.
            Stacked on phone. From md up the heading and the line sit on one row
            (`items-baseline` lines up their text); `md:flex-wrap` lets them wrap
            cleanly if a language is too long for one row. */}
        <div className="col-span-full bg-sea-under px-6 py-8 md:flex md:flex-wrap md:items-baseline md:gap-x-6 md:gap-y-2 md:px-8 md:py-8">
          <h3 className="text-[clamp(28px,3.4vw,40px)] font-semibold">
            {t.services.ai.title}
          </h3>
          <p className="mt-2.5 text-pretty text-[19px] text-on-sea-soft md:mt-0">
            {t.services.ai.body}
          </p>
        </div>

        {/* One tile per service. */}
        {t.services.items.map((service) => (
          <div key={service.title} className="bg-sea px-6 py-7 md:px-8 md:py-9">
            <h3 className="text-[21px] font-medium">{service.title}</h3>
            <p className="mt-2.5 text-pretty text-base text-on-sea-soft">
              {service.body}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
