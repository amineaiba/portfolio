"use client";

import Link from "next/link";
import type { Project, VisualKind } from "@/lib/projects";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { STEP_MS, useStory } from "./visuals/useStory";
import Booking from "./visuals/Booking";
import Chat from "./visuals/Chat";
import Queue from "./visuals/Queue";
import Quote from "./visuals/Quote";
import Transfer from "./visuals/Transfer";
import "./visuals/visuals.css";

// One picture per kind of project (`visual` in lib/projects.ts).
const PICTURES: Record<VisualKind, () => JSX.Element> = {
  chat: Chat,
  quote: Quote,
  queue: Queue,
  booking: Booking,
  transfer: Transfer,
};

// The living picture of a project, on its card and on its page: a colored box
// that plays the product's story in 3 steps, and 3 buttons to jump to a step.
//
// `data-step` on the box is the only link between React and the animation: the
// CSS in visuals/visuals.css reads it and shows the right elements.
//
// The box is hidden from screen readers (the text beside it says the same). It
// stays left-to-right in Arabic, because it looks like app screens.
export default function ProjectVisual({
  project,
  steps,
  href,
}: {
  project: Project;
  steps: string[]; // the 3 button texts
  href?: string; // on a card, the picture links to the project page
}) {
  const { t } = useLanguage();
  const { ref, step, playing, goTo } = useStory();
  const Picture = PICTURES[project.visual];
  const current = Math.max(step, 1); // step 0 is the opening frame of step 1

  const box = (
    <div ref={ref} className={`visual world-${project.visual}`} data-step={step} dir="ltr" aria-hidden="true">
      <Picture />
    </div>
  );

  return (
    <div>
      {href ? (
        // The title of the card has the same link, so the keyboard skips this one.
        <Link href={href} tabIndex={-1} aria-hidden="true" className="picture">
          {box}
        </Link>
      ) : (
        <div className="picture">{box}</div>
      )}

      <ol
        className={`steps ${step === 0 ? "is-waiting" : playing ? "is-playing" : ""}`}
        style={{ "--step-ms": `${STEP_MS}ms` } as React.CSSProperties}
      >
        {steps.map((label, i) => (
          <li key={label}>
            <button
              type="button"
              onClick={() => goTo(i + 1)}
              aria-current={current === i + 1 ? "step" : undefined}
              className={`step ${current > i + 1 ? "is-done" : ""}`}
            >
              <span className="sr-only">{t.visuals.playStep} </span>
              {label}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
