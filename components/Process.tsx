"use client";

import Section from "./Section";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

// PROCESS — "How I work". Four steps joined by one thin line.
// Each step has a number inside an 8-point star, then a title and a text.
// The steps are always a vertical list: star on the left, line going down.
// On large screens (lg) the heading sits on the left and the list on the right.
// The line uses start-* (not left) so it is also correct in Arabic.
export default function Process() {
  const { t } = useLanguage();
  const lastIndex = t.process.steps.length - 1;

  return (
    <Section id="process" tone="shade">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        {/* `lg:sticky` = on large screens the heading stays in view (stuck
            96px from the top) while the steps scroll past it. `lg:self-start`
            keeps it at the top of its column. `lg:max-w-[14ch]` breaks the
            line before "high-quality". */}
        <h2 className="section-title lg:sticky lg:top-24 lg:max-w-[14ch] lg:self-start">{t.process.heading}</h2>

        <ol className="grid gap-9">
          {t.process.steps.map((step, i) => (
            <li
              key={step.title}
              className="relative grid grid-cols-[56px_1fr] content-start gap-[18px]"
            >
              {/* The star: two rounded squares, the second turned 45 degrees. */}
              <div className="relative grid h-14 w-14 place-items-center text-lg font-semibold text-on-sea">
                <span
                  aria-hidden="true"
                  className="absolute inset-2 rounded-[3px] bg-sea"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-2 rotate-45 rounded-[3px] bg-sea"
                />
                {/* z-10 keeps the number above the two squares. */}
                <span className="relative z-10">
                  {/* Screen readers say "Step 1"; sighted users see only "1". */}
                  <span className="sr-only">{t.process.stepWord} </span>
                  {i + 1}
                </span>
              </div>

              <div>
                <h3 className="text-[21px] font-medium">{step.title}</h3>
                <p className="mt-1.5 text-pretty text-base text-muted">{step.body}</p>
              </div>

              {/* The joint to the next step (not drawn after the last one):
                  a vertical line under the star. */}
              {i < lastIndex && (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-8 start-[27px] top-[60px] w-0.5 bg-line"
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
