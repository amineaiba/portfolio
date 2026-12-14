"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";

// One project. There are two looks:
//  - FLAGSHIP: a wide framed card in two parts. The green part holds the name,
//    the tech tags, and the links. The light part holds Decisions, then Result.
//  - NORMAL: no box. A thick line on top, then name, description, tags, links.
// Tags cannot be pressed, so they are plain words (like the lists in
// Skills.tsx), not pills. The card is content, so it has square corners.
//
// The card's text comes from the dictionary, its tags/links from
// lib/projects.ts — merged into this `project` object by Projects.tsx.
export type MergedProject = {
  name: string;
  decisions?: string;
  result?: string;
  desc?: string;
  tags: string[];
  github: string;
  live: string | null;
  flagship: boolean;
  placeholder: boolean;
};

// Links that go to another site open in a new tab. "#" placeholders do not.
function linkProps(url: string) {
  const external = url.startsWith("http");
  return {
    href: url,
    target: external ? "_blank" : undefined,
    rel: external ? "noopener noreferrer" : undefined,
  };
}

export default function ProjectCard({ project }: { project: MergedProject }) {
  const { t } = useLanguage();
  const pj = t.projects;

  // ---------------------------------------------------------------- FLAGSHIP
  if (project.flagship) {
    return (
      <article className="grid overflow-hidden border-2 border-sea bg-field md:grid-cols-[1fr_1.15fr]">
        {/* Green part: name, tags, links. `surface-sea` = cream focus ring.
            `justify-center` centers the content up and down, because the
            light part next to it is taller. */}
        <div className="surface-sea flex flex-col justify-center bg-sea p-7 text-on-sea md:p-11">
          <h3 className="text-balance text-[clamp(1.625rem,3vw,2.125rem)]">
            {project.name}
          </h3>

          <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-[15px] font-normal text-on-sea-soft">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          {/* The links follow the tags. */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {project.live && (
              <a {...linkProps(project.live)} className="btn btn-sun btn-sm">
                {pj.liveLabel}
              </a>
            )}
            <a {...linkProps(project.github)} className="btn btn-on-sea btn-sm">
              {pj.codeLabel}
            </a>
          </div>
        </div>

        {/* Light part: the engineering decisions first, then the result. */}
        <div className="p-7 md:p-11">
          <p className="font-medium text-mark">{pj.decisionsLabel}</p>
          <p className="mt-1.5 text-pretty text-base text-muted">
            {project.decisions}
          </p>

          <p className="mt-6 font-medium text-mark">{pj.resultLabel}</p>
          <p className="mt-1.5 text-pretty text-[18px] font-normal text-ink">
            {project.result}
          </p>
        </div>
      </article>
    );
  }

  // ------------------------------------------------------------------ NORMAL
  return (
    <article className="border-t-2 border-ink py-7">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-2xl font-medium">{project.name}</h3>
        {project.placeholder && (
          <span className="text-[15px] font-normal text-muted">
            ({pj.sampleChip})
          </span>
        )}
      </div>

      {project.desc && (
        <p className="mt-2.5 max-w-[60ch] text-pretty text-base text-muted">
          {project.desc}
        </p>
      )}

      <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-[15px] font-normal text-muted">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <div className="mt-7 flex flex-wrap gap-2.5">
        {project.live && (
          <a {...linkProps(project.live)} className="btn btn-cta btn-sm">
            {pj.liveLabel}
          </a>
        )}
        <a {...linkProps(project.github)} className="btn btn-ghost btn-sm">
          {pj.codeLabel}
        </a>
      </div>
    </article>
  );
}
