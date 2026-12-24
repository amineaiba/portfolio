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
// The small Realtime chat project hides behind "Show more".
//
// PROJECTS[i] (lib/projects.ts) pairs with t.projects.items[i] by index.
export default function Work() {
  const { lang, t } = useLanguage();

  return (
    <Section id="work" title={t.work.heading} wide>
      <div className="mt-12 grid gap-16 md:mt-14 md:gap-24">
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
              <Link
                href={href}
                tabIndex={-1}
                aria-hidden="true"
                className={i % 2 === 1 ? "lg:order-2" : ""}
              >
                <ProjectVisual project={project} name={text.name} />
              </Link>
              <div>
                <p className="text-[14px] text-muted">{text.kind}</p>
                <h3 className="mt-1 text-[30px] leading-[1.15] md:text-[38px]">
                  <Link href={href} className="no-underline hover:underline hover:decoration-1 hover:underline-offset-4">
                    {text.name}
                  </Link>
                </h3>
                <p className="mt-1.5 font-serif text-[19px] leading-[1.45] text-ink-soft">{text.what}</p>
                <dl className="mt-5 grid grid-cols-[max-content_1fr] gap-x-5 gap-y-3 border-t border-line pt-5 text-[16px]">
                  {text.card.map((line) => (
                    <div key={line.label} className="contents">
                      <dt className="pt-0.5 text-[13px] font-medium text-muted">{line.label}</dt>
                      {/* **text** in the copy is shown bold (the numbers). */}
                      <dd className="text-ink-soft">
                        {line.text.split(/\*\*(.+?)\*\*/).map((part, j) =>
                          j % 2 ? <b key={j} className="font-semibold text-ink">{part}</b> : part
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="flex flex-col items-start gap-3 pt-4">
                  <Tags tags={project.tags} label={t.work.techLabel} />
                  <div className="flex flex-wrap gap-x-5 text-[15px]">
                    <Link href={href} className="link">
                      {t.work.readMore} <span className="arrow" aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <details className="group/more mt-14 border-t border-line">
        <summary className="mt-3 inline-flex min-h-[48px] items-center gap-2 font-medium">
          {t.work.showMore}
          <span aria-hidden="true" className="font-serif text-[22px] leading-none group-open/more:hidden">+</span>
          <span aria-hidden="true" className="hidden font-serif text-[22px] leading-none group-open/more:inline">−</span>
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
