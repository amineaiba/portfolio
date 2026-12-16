"use client";

import { siteConfig } from "@/lib/siteConfig";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Section from "./Section";

// ABOUT — one lead line, three short points, and a card with my tools and languages.
export default function About() {
  const { t } = useLanguage();

  return (
    <Section id="about" label={t.about.label} title={t.about.heading}>
      <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
        <div className="max-w-[60ch]">
          <p className="font-serif text-[24px] leading-[1.3] md:text-[28px]">{t.about.lead}</p>
          <ul className="mt-8 grid gap-5">
            {t.about.points.map((point) => (
              <li key={point.title} className="border-s-2 border-ink ps-4">
                <h3 className="font-sans text-[17px] font-semibold md:text-[18px]">{point.title}</h3>
                <p className="mt-1 text-[16px] text-muted md:text-[17px]">{point.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <aside className="tile p-5">
          <h3 className="text-[19px]">{t.about.toolsLabel}</h3>
          <dl className="mt-4 grid gap-4">
            {siteConfig.tools.map((group, i) => (
              <div key={t.about.toolGroups[i]}>
                <dt className="text-[13px] font-medium text-muted">{t.about.toolGroups[i]}</dt>
                <dd dir="ltr" className="mt-1.5 flex flex-wrap gap-1.5 rtl:justify-end">
                  {group.map((tool) => (
                    <span key={tool} className="pill">{tool}</span>
                  ))}
                </dd>
              </div>
            ))}
            <div className="border-t border-line pt-4">
              <dt className="text-[13px] font-medium text-muted">{t.about.langsLabel}</dt>
              <dd className="mt-1 text-[15px]">{t.about.langs}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </Section>
  );
}
