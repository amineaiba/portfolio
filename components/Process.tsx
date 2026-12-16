"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Section from "./Section";

// HOW I WORK — four steps on one line, on a tinted band so the page has rhythm.
// Wide screens: a line runs across the dots. Phones: it runs down the side.
export default function Process() {
  const { t } = useLanguage();

  return (
    <Section id="process" label={t.process.label} title={t.process.heading} className="bg-panel" wide>
      <ol className="relative mt-10 grid gap-8 md:mt-14 lg:grid-cols-4 lg:gap-8">
        {/* the line: horizontal on wide screens; on phones each step draws its own piece down to the next dot */}
        <span aria-hidden className="absolute end-[calc(25%-46px)] start-0 top-[22px] hidden h-px lg:block" style={{ background: "var(--ink)" }} />
        {t.process.steps.map((step, i) => (
          <li key={step.title} className="relative grid grid-cols-[44px_1fr] gap-x-5 lg:block">
            {i < t.process.steps.length - 1 && (
              <span aria-hidden className="absolute -bottom-8 start-[21px] top-11 w-px lg:hidden" style={{ background: "var(--ink)" }} />
            )}
            <span className="step-dot">{i + 1}</span>
            <div className="lg:mt-6 lg:pe-4">
              <h3 className="text-[22px] leading-[1.25] lg:text-[24px]">{step.title}</h3>
              <p className="mt-2 text-[16px] text-muted">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
