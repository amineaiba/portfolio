"use client";

import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/lib/projects";
import { siteConfig } from "@/lib/siteConfig";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { localePath } from "@/lib/i18n/languages";
import Section from "./Section";
import DemoVideo from "./DemoVideo";
import ProjectVisual from "./ProjectVisual";
import WhatsAppButton, { WhatsAppIcon } from "./WhatsAppButton";
import { ExternalLinks, Tags } from "./Work";

// ONE PROJECT PAGE: Problem → What I built → See it work (video) →
// Result → Screenshots. The video and the screenshots only show if there are any.
// `index` points at PROJECTS[index] (lib/projects.ts) and at
// t.projects.items[index] (the translated text).
export default function ProjectPage({ index }: { index: number }) {
  const { lang, t } = useLanguage();
  const project = PROJECTS[index];
  const item = t.projects.items[index];
  const page = item.page;
  const labels = t.projects.page;
  const next = (index + 1) % PROJECTS.length;

  return (
    <>
      <header className="pb-10 pt-5 md:pt-16">
        <div className="wrap">
          <Link href={localePath(lang, "/#work")} className="link text-[15px]">
            <span className="arrow-back" aria-hidden="true">&larr;</span> {labels.back}
          </Link>
          <p className="fade-in mt-5 text-[15px] text-muted">
            {item.name} · {item.kind}
          </p>
          <h1 className="fade-in mt-2 max-w-[18ch] text-[min(42px,11vw)] leading-[1.04] tracking-[-0.025em] sm:text-[48px] lg:text-[62px]">
            {page.title}
          </h1>
          <p className="fade-in fade-in-2 mt-5 max-w-[56ch] text-[18px] text-muted md:text-[19px]">{page.intro}</p>
          <dl className="fade-in fade-in-3 mt-8 border-t border-ink md:grid md:grid-cols-4 md:gap-x-4">
            {page.facts.map((fact) => (
              <div key={fact.label} className="flex items-baseline justify-between gap-6 border-b border-line py-2.5 md:block md:border-0 md:pb-0 md:pe-4 md:pt-3.5">
                <dt className="text-[14px] text-muted">{fact.label}</dt>
                <dd className="m-0 text-end font-serif text-[19px] leading-[1.35] md:text-start">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="wrap mb-6 md:mb-24">
        <ProjectVisual project={project} steps={item.steps} />
      </div>

      <Section id="problem" label={labels.problem} title={page.problemHeading}>
        <div className="mt-5 grid max-w-[62ch] gap-4 text-ink-soft">
          {page.problem.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      <Section id="built" label={labels.built} title={page.builtHeading}>
        {page.builtIntro && <p className="mt-5 max-w-[62ch] text-ink-soft">{page.builtIntro}</p>}
        <ol className="mt-7 max-w-[760px] border-t border-ink">
          {page.built.map((b, i) => (
            <li key={b.title} className="grid grid-cols-[30px_1fr] gap-3 sm:grid-cols-[44px_1fr] border-b border-line py-[18px]">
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

      {project.demo && (
        <Section id="demo" title={labels.demo} wide>
          <figure className="m-0 mt-8">
            <DemoVideo demo={project.demo} world={project.visual} label={labels.demo} />
            <figcaption className="mt-3 max-w-[62ch] text-[15px] text-muted">{page.demo}</figcaption>
          </figure>
        </Section>
      )}

      <Section id="result" label={labels.result} title={page.resultHeading}>
        {page.stats.length > 0 && (
          // Phones: one row per number, with its label beside it. Wider: columns.
          <dl className="mt-7 border-t border-ink sm:grid sm:grid-cols-3 sm:gap-6 sm:border-0">
            {page.stats.map((s) => (
              <div key={s.label} className="flex items-center gap-4 border-b border-line py-3.5 sm:block sm:border-b-0 sm:border-t sm:border-ink sm:pb-0">
                <dd className="m-0 w-[132px] shrink-0 whitespace-nowrap font-serif text-[40px] max-sm:rtl:text-[32px] leading-none sm:w-auto md:text-[52px] rtl:text-right" dir="ltr">
                  {s.value}
                </dd>
                <dt className="text-[15px] leading-[1.4] text-muted sm:mt-2">{s.label}</dt>
              </div>
            ))}
          </dl>
        )}
        <div className="mt-6 grid max-w-[62ch] gap-4 text-ink-soft">
          {page.result.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {project.links.github && (
          <div className="mt-3">
            <ExternalLinks links={project.links} />
          </div>
        )}
      </Section>

      {project.shots.length > 0 && (
        // A title (not a label) gives a real <h2>. The classes keep it small.
        <Section
          id="screenshots"
          title={labels.screenshots}
          wide
          className="max-md:py-10 [&_h2]:font-sans [&_h2]:text-[15px] [&_h2]:font-medium [&_h2]:leading-normal [&_h2]:tracking-normal [&_h2]:text-muted"
        >
          <div className="mt-8 grid gap-12">
            {project.shots.map((shot, i) => (
              <figure key={shot.src} className="m-0">
                {shot.plain ? (
                  // This image has its own background: no frame needed.
                  <Image
                    src={shot.src}
                    alt={page.shots[i] ?? item.name}
                    width={shot.width}
                    height={shot.height}
                    sizes="(min-width: 1120px) 1000px, 100vw"
                    className="h-auto w-full sm:rounded-[10px] max-sm:-mx-5 max-sm:w-[calc(100%+40px)] max-sm:max-w-none"
                  />
                ) : (
                  <div className="bg-panel p-4 max-sm:-mx-5 max-sm:px-2.5 sm:rounded-[10px] sm:p-8 md:p-12" dir="ltr">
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
                )}
                {page.shots[i] && <figcaption className="mt-3 text-[14px] text-muted">{page.shots[i]}</figcaption>}
              </figure>
            ))}
          </div>
        </Section>
      )}

      <Section id="next" label={t.contact.label} title={labels.nextHeading} className="band max-md:py-16">
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <WhatsAppButton message={labels.askMessage.replace("{name}", item.name)} className="btn btn-main max-sm:w-full">
            <WhatsAppIcon />
            {t.hero.ctaPrimary}
          </WhatsAppButton>
          <Link href={localePath(lang, `/work/${PROJECTS[next].slug}`)} className="btn btn-line max-sm:w-full">
            {t.projects.items[next].name} <span className="arrow" aria-hidden="true">&rarr;</span>
          </Link>
        </div>
        <a className="link mt-3 text-[15px] text-muted" href={`mailto:${siteConfig.email}`}>
          {labels.emailInstead}
        </a>
      </Section>
    </>
  );
}
