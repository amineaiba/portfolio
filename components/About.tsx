"use client";

import { siteConfig } from "@/lib/siteConfig";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Section from "./Section";

// ABOUT — two short paragraphs, and a card with my tools and languages.
export default function About() {
  const { t } = useLanguage();

  return (
    <Section id="about" number="05" label={t.about.label} title={t.about.heading}>
      <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
        <div className="grid max-w-[60ch] gap-[18px] text-[17px] md:text-[18px]">
          {t.about.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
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
