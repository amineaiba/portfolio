"use client";

import { useState } from "react";
import Section from "./Section";
import ProjectCard, { type MergedProject } from "./ProjectCard";
import { PROJECTS } from "@/lib/projects";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

// PROJECTS — merges the translated card text (t.projects.items) with the
// language-neutral tags/links (lib/projects.ts) by index, then lays them out:
// a flagship project takes the full width, the others sit two per row.
// Shows the first 3 with a "view all" button when there are more.
export default function Projects() {
  const { t } = useLanguage();
  const [showAll, setShowAll] = useState(false);

  // Pair each translated item with its meta entry (same index).
  const all: MergedProject[] = t.projects.items.map((item, i) => ({
    ...item,
    ...PROJECTS[i],
  }));

  const visible = showAll ? all : all.slice(0, 3);
  const canToggle = all.length > 3;

  return (
    <Section id="projects">
      <h2 className="section-title">{t.projects.heading}</h2>

      {/* Two columns on wide screens. A flagship spans both columns. */}
      <div className="mt-12 grid gap-x-6 md:grid-cols-2">
        {visible.map((project, i) => (
          <div
            key={i}
            className={project.flagship ? "mb-6 md:col-span-2" : ""}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>

      {canToggle && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="btn btn-ghost btn-sm"
          >
            {showAll ? t.projects.viewLess : t.projects.viewAll}
          </button>
        </div>
      )}
    </Section>
  );
}
