"use client";

import Section from "./Section";
import { SKILLS } from "@/lib/skills";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

// SKILLS — a grid of tiles, one per group. Group labels are translated
// (t.skills.groups); the tool names are language-neutral and come from
// lib/skills.ts. They are matched to the labels by index: SKILLS[i] <-> groups[i].
export default function Skills() {
  const { t } = useLanguage();

  // Display order. The LAST group (the AI tools) is shown FIRST, as the green
  // tile. The other groups follow in their normal order.
  // These are indexes into SKILLS / t.skills.groups, so the pairing stays right.
  const lastIndex = t.skills.groups.length - 1;
  const displayOrder = [
    lastIndex,
    ...t.skills.groups.slice(0, lastIndex).map((_, i) => i),
  ];

  return (
    // No top padding: this section sits right under About.
    <Section id="skills" className="pb-[72px] md:pb-[104px]">
      <h2 className="section-title">{t.skills.heading}</h2>

      <div className="tiles tiles-chalk mt-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {displayOrder.map((i) => {
          const isAi = i === lastIndex;
          return (
            <div
              key={i}
              className={`px-[22px] pb-[26px] pt-[22px] ${
                isAi ? "surface-sea bg-sea text-on-sea" : "bg-base"
              }`}
            >
              <h3
                className={`text-[17px] font-medium ${
                  isAi ? "text-on-sea-soft" : "text-muted"
                }`}
              >
                {t.skills.groups[i]}
              </h3>
              <ul className="mt-2.5 flex flex-wrap gap-x-[18px] gap-y-1 text-[18px] font-normal">
                {SKILLS[i].map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
