"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Section from "./Section";

// HOW I WORK — four short steps, side by side on wide screens.
export default function Process() {
  const { t } = useLanguage();

  return (
    <Section id="process" number="03" label={t.process.label} title={t.process.heading}>
      <ol className="mt-10 grid gap-6 sm:grid-cols-2 md:mt-12 md:gap-8 lg:grid-cols-4">
        {t.process.steps.map((step, i) => (
          <li key={step.title} className="border-t border-ink pt-[18px]">
            <i className="font-serif text-[16px] text-muted">{i + 1}</i>
            <h3 className="mb-2 mt-3 text-[22px]">{step.title}</h3>
            <p className="text-[16px] text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
