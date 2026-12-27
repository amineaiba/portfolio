"use client";

import Link from "next/link";
import { MORE_PROJECT, PROJECTS } from "@/lib/projects";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localePath } from "@/lib/i18n/languages";
import Section from "./Section";
import ProjectVisual from "./ProjectVisual";

// WORK — one wide card per project: the picture on one side, the text on the
// other (they swap sides on every second card). All cards share one style.
// Each card links to the project's own page (/work/<slug>).
// The picture plays a short story (see ProjectVisual). Its step buttons are
// not inside the link, so a press on them never leaves the page.
// The small Realtime chat project hides behind "Show more".
//
// PROJECTS[i] (lib/projects.ts) pairs with t.projects.items[i] by index.
export default function Work() {
  const { lang, t } = useLanguage();

  return (
    <Section id="work" title={t.work.heading} wide>
      <div className="mt-9 grid gap-12 sm:gap-16 md:mt-14 md:gap-24">
        {PROJECTS.map((project, i) => {
          const text = t.projects.items[i];
          const href = localePath(lang, `/work/${project.slug}`);
          return (
            <article
              key={project.slug}
              className={`group grid items-center gap-6 lg:gap-14 ${
                // the picture always gets the wider column
                i % 2 === 1 ? "lg:grid-cols-[1fr_1.35fr]" : "lg:grid-cols-[1.35fr_1fr]"
              }`}
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <ProjectVisual project={project} steps={text.steps} href={href} />
              </div>
              <div>
                <p className="text-[14px] text-muted">{text.kind}</p>
                <h3 className="mt-1 text-[42px] leading-[1.05] tracking-[-0.02em] md:text-[52px]">
                  <Link href={href} className="no-underline hover:underline hover:decoration-1 hover:underline-offset-8">
                    {text.name}
                  </Link>
                </h3>
                <p className="mt-2 font-serif text-[21px] leading-[1.35] text-ink">{text.what}</p>
                <dl className="mt-5 grid gap-3 text-[16px] leading-[1.55]">
                  {text.card.map((line, j) => (
                    // The last line is the result: a dark rule and bigger text.
                    <div
                      key={line.label}
                      className={j === text.card.length - 1 ? "card-result" : "grid grid-cols-[104px_1fr] gap-x-3"}
                    >
                      <dt className="text-[14px] leading-[25px] text-muted">{line.label}</dt>
                      <dd className="text-ink-soft">
                        <Bold text={line.text} />
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-5 flex flex-col items-start gap-4">
                  <Link href={href} className="btn btn-line max-sm:w-full">
                    {t.work.readMore} <span className="arrow" aria-hidden="true">&rarr;</span>
                  </Link>
                  <Tags tags={project.tags} label={t.work.techLabel} />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <details className="mt-12 border-t border-line sm:mt-14">
        <summary className="flex min-h-[56px] items-center justify-between font-medium sm:mt-3 sm:inline-flex sm:min-h-[48px] sm:gap-3">
          {t.work.showMore}
          <span aria-hidden="true" className="plus" />
        </summary>
        <div className="grid gap-x-6 gap-y-2 pb-1 pt-4 md:grid-cols-[1fr_auto] md:items-baseline">
          <h3 className="text-[22px]">{t.work.more.name}</h3>
          <ExternalLinks links={MORE_PROJECT.links} />
          <p className="text-[16px] text-muted">{t.work.more.text}</p>
          <Tags tags={MORE_PROJECT.tags} label={t.work.techLabel} />
        </div>
      </details>
    </Section>
  );
}

// Shows **text** from the dictionary in bold (the benefit).
// Splitting "**No wrong orders.** In 64" on the stars gives ["", "No wrong orders.", " In 64"]: every
// second part is a bold one.
function Bold({ text }: { text: string }) {
  return text.split(/\*\*(.+?)\*\*/).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));
}

// "Python · Gemini · gRPC"
export function Tags({ tags, label }: { tags: string[]; label: string }) {
  return (
    <ul aria-label={label} className="text-[14px] text-muted">
      {tags.map((tag, i) => (
        <li key={tag} className="inline">
          {i > 0 && " · "}
          {tag}
        </li>
      ))}
    </ul>
  );
}

// GitHub link, opened in a new tab.
export function ExternalLinks({ links }: { links: { github?: string } }) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-wrap gap-x-5 text-[15px]">
      {links.github && (
        <a className="link" href={links.github} target="_blank" rel="noopener noreferrer">
          {t.work.github}&nbsp;↗
        </a>
      )}
    </div>
  );
}
