"use client";

import { siteConfig } from "@/lib/siteConfig";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Section from "./Section";

// ABOUT — who I am in one line, three short points, then my tools and languages.
export default function About() {
  const { t } = useLanguage();

  return (
    <Section id="about" title={t.about.heading}>
      <p className="max-w-[30ch] font-serif text-[24px] leading-[1.3] md:text-[34px]">{t.about.lead}</p>

      <ul className="mt-10 grid gap-7 border-t border-ink pt-7 md:grid-cols-3 md:gap-8">
        {t.about.points.map((point) => (
          <li key={point.title}>
            <h3 className="font-sans text-[17px] font-semibold">{point.title}</h3>
            <p className="mt-1.5 text-[16px] text-muted">{point.text}</p>
          </li>
        ))}
      </ul>

      <h3 className="mt-12 text-[22px]">{t.about.toolsLabel}</h3>
      <dl className="mt-4 border-t border-line">
        {siteConfig.tools.map((group, i) => (
          <Row key={t.about.toolGroups[i]} label={t.about.toolGroups[i]}>
            <span dir="ltr">{group.join(" · ")}</span>
          </Row>
        ))}
        <Row label={t.about.langsLabel}>{t.about.langs}</Row>
      </dl>
    </Section>
  );
}

// One line of the list: the label on the start side, the value next to it.
function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[104px_minmax(0,1fr)] gap-4 border-b border-line py-3.5 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-6">
      <dt className="pt-px text-[15px] text-muted">{label}</dt>
      <dd className="text-[16px]">{children}</dd>
    </div>
  );
}
