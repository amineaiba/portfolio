"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Section from "./Section";
import WhatsAppButton, { WhatsAppIcon } from "./WhatsAppButton";

// SERVICES — a big typographic list. Pick a service to see who it is for and
// what you get.
//   - Wide screens: the list on one side, a dark panel on the other. Hover or
//     click a row to change the panel.
//   - Phones: the panel opens under the row you tap (an accordion).

type Item = { title: string; text: string; for: string; gets: string[] };

function Panel({ item }: { item: Item }) {
  const { t } = useLanguage();
  return (
    <div className="svc-panel band">
      <p className="text-muted text-[13px] font-medium">{t.services.forLabel}</p>
      <p className="mt-1.5 font-serif text-[22px] leading-[1.3] md:text-[26px]">{item.for}</p>
      <p className="text-muted mt-4 text-[16px]">{item.text}</p>

      <p className="text-muted mt-7 text-[13px] font-medium">{t.services.getsLabel}</p>
      <ul className="mt-2 grid gap-2.5">
        {item.gets.map((g) => (
          <li key={g} className="flex items-start gap-3 text-[16px]">
            <svg viewBox="0 0 16 16" aria-hidden className="mt-[5px] h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M2.5 8.5l3.5 3.5 7.5-8" />
            </svg>
            {g}
          </li>
        ))}
      </ul>

      <WhatsAppButton
        message={t.services.askMessage + item.title}
        className="btn btn-main mt-8"
      >
        <WhatsAppIcon className="h-[18px] w-[18px]" />
        {t.services.ask}
      </WhatsAppButton>
    </div>
  );
}

export default function Services() {
  const { t } = useLanguage();
  const items = t.services.items as Item[];
  const [open, setOpen] = useState(0); // phone: open row, -1 = none
  const [shown, setShown] = useState(0); // wide screens: row in the panel

  // On wide screens the panel never closes, so a second click must not mark
  // the row as closed. On a phone the second click closes the drawer.
  const isWide = () => window.matchMedia("(min-width: 1024px)").matches;

  const pick = (i: number) => {
    setShown(i);
    setOpen((o) => (o === i && !isWide() ? -1 : i));
  };

  return (
    <Section id="services" title={t.services.heading} wide>
      <div className="mt-10 grid items-start gap-10 md:mt-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
        <ul className="border-t border-ink">
          {items.map((item, i) => (
            <li key={item.title} className="border-b border-line">
              <button
                type="button"
                aria-expanded={open === i}
                // both panels: CSS shows only one of them for the screen width
                aria-controls={`svc-${i} svc-wide-${i}`}
                onClick={() => pick(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && isWide() && pick(i)}
                className={`svc-row ${shown === i ? "is-on" : ""}`}
              >
                <span className="svc-title">{item.title}</span>
                <span aria-hidden className="plus lg:hidden" />
                <span aria-hidden className="svc-arrow hidden lg:block">→</span>
              </button>

              {/* phone: the panel opens under the row, from edge to edge */}
              {/* inert: a closed panel can't take keyboard focus (React 18 wants "") */}
              <div
                id={`svc-${i}`}
                className={`svc-drawer max-sm:-mx-5 lg:hidden ${open === i ? "is-open" : ""}`}
                {...(open === i ? {} : ({ inert: "" } as object))}
              >
                <div className="overflow-hidden">
                  <div className="sm:pb-5">
                    <Panel item={item} />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* wide screens: all panels in one grid cell, so the box keeps the
            height of the tallest and the page never jumps. Only one shows. */}
        <div className="hidden lg:grid">
          {items.map((item, i) => (
            <div key={item.title} id={`svc-wide-${i}`} className={`svc-slot ${shown === i ? "is-on" : ""}`} aria-hidden={shown !== i}>
              <Panel item={item} />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
