"use client";

import { MORE_PROJECT, PROJECTS } from "@/lib/projects";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Section from "./Section";
import ProjectVisual from "./ProjectVisual";

// WORK — one wide card per project: the picture on one side, the text on the
// other (they swap sides on every second card). All cards share one style.
// Each card links to the project's own page (/work/<slug>).
// The small Realtime chat project hides behind "Show more".
//
// PROJECTS[i] (lib/projects.ts) pairs with t.projects.items[i] by index.
export default function Work() {
  const { t } = useLanguage();

  return (
    <Section id="work" number="02" label={t.work.label} title={t.work.heading} wide>
      <div className="mt-12 grid gap-16 md:mt-14 md:gap-24">
        {PROJECTS.map((project, i) => {
          const text = t.projects.items[i];
          const href = `/work/${project.slug}`;
          return (
            <article
              key={project.slug}
              className="group grid items-center gap-6 md:grid-cols-[1.2fr_1fr] md:gap-14"
            >
              <a
                href={href}
                tabIndex={-1}
                aria-hidden="true"
                className={i % 2 === 1 ? "md:order-2" : ""}
              >
                <ProjectVisual project={project} name={text.name} />
              </a>
              <div>
                <p className="text-[14px] text-muted">{text.kind}</p>
                <h3 className="mt-1 text-[28px] leading-[1.15] md:text-[32px]">
                  <a href={href} className="no-underline hover:underline hover:decoration-1 hover:underline-offset-4">
                    {text.name}
                  </a>
                </h3>
                <p className="mt-1.5 font-serif text-[19px] leading-[1.45] text-ink-soft">{text.what}</p>
                <div className="mt-3.5 grid gap-2.5 text-[16px] text-muted">
                  {text.card.map((line) => (
                    <p key={line.text}>
                      {line.label && <b className="font-medium text-ink">{line.label} </b>}
                      {line.text}
                    </p>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1 pt-4">
                  <Tags tags={project.tags} label={t.work.techLabel} />
                  <div className="flex flex-wrap gap-x-5 text-[15px]">
                    <a href={href} className="link">
                      {t.work.readMore} <span className="arrow" aria-hidden="true">&rarr;</span>
                    </a>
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

// GitHub / Live links, opened in a new tab.
export function ExternalLinks({ links }: { links: { github?: string; live?: string } }) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-wrap gap-x-5 text-[15px]">
      {links.github && (
        <a className="link" href={links.github} target="_blank" rel="noopener noreferrer">
          {t.work.github}&nbsp;↗
        </a>
      )}
      {links.live && (
        <a className="link" href={links.live} target="_blank" rel="noopener noreferrer" title={t.work.liveNote}>
          {t.work.live}&nbsp;↗
        </a>
      )}
    </div>
  );
}
