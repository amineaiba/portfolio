"use client";

import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/lib/projects";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localePath } from "@/lib/i18n/languages";
import Section from "./Section";
import ProjectVisual from "./ProjectVisual";
import WhatsAppButton, { WhatsAppIcon } from "./WhatsAppButton";
import { ExternalLinks, Tags } from "./Work";

// ONE PROJECT PAGE: Problem → What I built → Result → Screenshots.
// `index` points at PROJECTS[index] (lib/projects.ts) and at
// t.projects.items[index] (the translated text).
export default function ProjectPage({ index }: { index: number }) {
  const { lang, t } = useLanguage();
  const project = PROJECTS[index];
  const item = t.projects.items[index];
  const page = item.page;
  const labels = t.projects.page;
  const next = (index + 1) % PROJECTS.length;

  // Section numbers follow the sections that are really shown.
  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  return (
    <>
      <header className="pb-10 pt-10 md:pt-16">
        <div className="wrap">
          <Link href={localePath(lang, "/#work")} className="link text-[15px]">
            <span className="arrow-back" aria-hidden="true">&larr;</span> {labels.back}
          </Link>
          <p className="fade-in mt-6 text-[15px] text-muted">
            {item.name} · {item.kind}
          </p>
          <h1 className="fade-in mt-2 max-w-[18ch] text-[38px] leading-[1.06] tracking-[-0.025em] sm:text-[48px] lg:text-[62px]">
            {page.title}
          </h1>
          <p className="fade-in fade-in-2 mt-5 max-w-[56ch] text-[18px] text-muted md:text-[19px]">{page.intro}</p>
          <dl className="fade-in fade-in-3 mt-8 grid grid-cols-2 gap-x-4 border-t border-ink md:grid-cols-4">
            {page.facts.map((fact) => (
              <div key={fact.label} className="pe-4 pt-3.5">
                <dt className="text-[14px] text-muted">{fact.label}</dt>
                <dd className="m-0 font-serif text-[19px] leading-[1.35]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="wrap mb-16 md:mb-24">
        <ProjectVisual project={project} name={item.name} className="md:!aspect-[16/8]" />
      </div>

      <Section id="problem" number={num()} label={labels.problem} title={page.problemHeading}>
        <div className="mt-5 grid max-w-[62ch] gap-4 text-ink-soft">
          {page.problem.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      <Section id="built" number={num()} label={labels.built} title={page.builtHeading}>
        {page.builtIntro && <p className="mt-5 max-w-[62ch] text-ink-soft">{page.builtIntro}</p>}
        <ol className="mt-7 max-w-[760px] border-t border-ink">
          {page.built.map((b, i) => (
            <li key={b.title} className="grid grid-cols-[44px_1fr] gap-3 border-b border-line py-[18px]">
              <i className="font-serif text-[16px] leading-[1.6] text-muted">{String(i + 1).padStart(2, "0")}</i>
              <div>
                <b className="block font-medium">{b.title}</b>
                <span className="text-[16px] text-muted">{b.text}</span>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-6">
          <Tags tags={project.tags} label={t.work.techLabel} />
        </div>
      </Section>

      <Section id="result" number={num()} label={labels.result} title={page.resultHeading}>
        {page.stats.length > 0 && (
          <dl className="mt-7 grid gap-6 sm:grid-cols-3">
            {page.stats.map((s) => (
              <div key={s.label} className="border-t border-ink pt-3.5">
                <dd className="m-0 font-serif text-[40px] leading-none md:text-[52px] rtl:text-right" dir="ltr">
                  {s.value}
                </dd>
                <dt className="mt-2 text-[15px] text-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
        )}
        <div className="mt-6 grid max-w-[62ch] gap-4 text-ink-soft">
          {page.result.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-3">
          <ExternalLinks links={project.links} />
        </div>
      </Section>

      {project.shots.length > 0 && (
        <Section id="screenshots" number={num()} label={labels.screenshots} wide>
          <div className="mt-8 grid gap-12">
            {project.shots.map((shot, i) => (
              <figure key={shot.src} className="m-0">
                <div className="rounded-[10px] bg-panel p-4 sm:p-8 md:p-12" dir="ltr">
                  <div className="browser">
                    <div className="browser-bar" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <Image
                      src={shot.src}
                      alt={page.shots[i] ?? item.name}
                      width={shot.width}
                      height={shot.height}
                      sizes="(min-width: 1120px) 1000px, 100vw"
                      className="h-auto w-full"
                    />
                  </div>
                </div>
                {page.shots[i] && <figcaption className="mt-3 text-[14px] text-muted">{page.shots[i]}</figcaption>}
              </figure>
            ))}
          </div>
        </Section>
      )}

      <Section id="next" number={num()} label={t.contact.label} title={labels.nextHeading}>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <WhatsAppButton className="btn btn-main max-sm:w-full">
            <WhatsAppIcon />
            {t.hero.ctaPrimary}
          </WhatsAppButton>
          <Link href={localePath(lang, `/work/${PROJECTS[next].slug}`)} className="btn btn-line max-sm:w-full">
            {t.projects.items[next].name} <span className="arrow" aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </Section>
    </>
  );
}
