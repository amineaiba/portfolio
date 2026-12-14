"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Section from "./Section";

// SERVICES — three things I build, as simple rows.
export default function Services() {
  const { t } = useLanguage();

  return (
    <Section id="services" number="01" label={t.services.label} title={t.services.heading}>
      <ul className="mt-10 border-t border-ink md:mt-12">
        {t.services.items.map((item) => (
          <li
            key={item.title}
            className="grid gap-1.5 border-b border-line py-6 md:grid-cols-[1fr_1.3fr] md:gap-8 md:py-7"
          >
            <h3 className="text-[23px] leading-[1.25] md:text-[25px]">{item.title}</h3>
            <p className="text-muted">{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
