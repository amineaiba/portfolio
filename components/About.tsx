"use client";

import Section from "./Section";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

// ABOUT — ONE column of text, about 62 characters wide (easy to read):
// the heading, then the short note (muted), then the paragraphs.
//
// The text comes from `about` in lib/i18n/dictionaries.ts, per language:
//   - `about.note` is the short note under the heading (first line)
//   - `about.body` is an array of paragraphs
// To reword the intro, edit them there.
export default function About() {
  const { t } = useLanguage();

  return (
    <Section id="about">
      {/* `max-w-[62ch]` = the column is at most 62 characters wide. */}
      <div className="max-w-[62ch]">
        <h2 className="section-title">{t.about.heading}</h2>
        {/* The note is a plain paragraph, not a box. */}
        <p className="mt-6 text-base text-muted">{t.about.note}</p>

        {/* Paragraphs: `space-y-[18px]` puts 18px between them. */}
        <div className="mt-5 space-y-[18px]">
          {t.about.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}
