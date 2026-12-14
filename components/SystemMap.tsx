"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

// THE HERO MAP — the one signature element of the site.
//
// A deep green arch (a Casbah doorway) with a small map inside it. The map shows, in
// plain words, what a system is made of:
//   above the dashed line = what the customers see (them + the app)
//   below the dashed line = the part they never see (rules, data, AI)
// The visitor can hover, tap, or tab to a part. The cream plate at the
// bottom then says in one line what that part does for a business.
//
// How it is built (no library, no canvas):
//  - The parts ("nodes") are normal <button>s, placed with `left` / `top` in
//    percent inside the arch.
//  - The lines are ONE <svg> stretched over the same box. Its viewBox is
//    400 x 540, so an x of 200 = 50% and a y of 270 = 50%. That is how the
//    lines meet the buttons: both use the same percent positions.
//  - `active` (React state) remembers which part is selected.
//
// The text comes from `hero.map` in lib/i18n/dictionaries.ts. `hero.map.nodes`
// and the NODES list below are matched by index (same order in both).

// Position and icon of each node. Order: customers, app, rules, data, AI.
// x and y are the CENTER of the node, in percent of the arch's inner box.
// To change the SVG lines to match, convert: svgX = x * 4, svgY = y * 5.4.
const NODES = [
  {
    x: 50,
    y: 15.7,
    // Two people.
    icon: (
      <>
        <circle cx="9" cy="8" r="3.2" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M16 14.2c2.8.3 5 2.6 5 5.8" />
      </>
    ),
  },
  {
    x: 50,
    y: 30.2,
    // A phone.
    icon: (
      <>
        <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
        <path d="M10.5 18h3" />
      </>
    ),
  },
  {
    x: 50,
    y: 66,
    // Sliders (settings / rules).
    icon: (
      <>
        <path d="M4 6h10M4 12h16M4 18h7" />
        <circle cx="17" cy="6" r="2.2" />
        <circle cx="14" cy="18" r="2.2" />
      </>
    ),
  },
  {
    x: 26,
    y: 87,
    // A database cylinder.
    icon: (
      <>
        <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
        <path d="M4.5 5.5v13c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-13M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" />
      </>
    ),
  },
  {
    x: 74,
    y: 87,
    // A speech bubble (the assistant answers questions).
    icon: <path d="M4 5h16v11H9l-5 4z" />,
  },
];

// Where the dashed "surface" line sits, in percent from the top.
const SURFACE_Y = 46.3;

// The lines between the nodes, as SVG paths (viewBox 400 x 540).
const WIRES = [
  { d: "M200 85 V163", slow: false }, // customers -> app
  { d: "M200 163 V356", slow: false }, // app -> rules
  { d: "M200 356 C200 415, 104 410, 104 470", slow: true }, // rules -> data
  { d: "M200 356 C200 415, 296 410, 296 470", slow: true }, // rules -> AI
  { d: "M104 470 H296", slow: true }, // data <-> AI
];

// Small cream dots that travel along the lines (a request going down, an
// answer coming back up, and the AI reading the data).
const PACKETS = [
  { path: "M200 85 V356 C200 415, 104 410, 104 470", dur: "3.2s", begin: "0s" },
  { path: "M296 470 C296 410, 200 415, 200 356 V85", dur: "3.6s", begin: "1.2s" },
  { path: "M104 470 H296", dur: "2.8s", begin: "0.6s" },
];

export default function SystemMap() {
  const { t } = useLanguage();
  const m = t.hero.map;

  // Index of the selected node, or null when nothing is selected yet.
  const [active, setActive] = useState<number | null>(null);

  // What the plate says: the selected node's text, or the hint at the start.
  const plateTitle = active === null ? m.hintTitle : m.nodes[active].label;
  const plateBody = active === null ? m.hintBody : m.nodes[active].line;

  return (
    // `surface-sea` makes the keyboard focus ring cream (visible on green).
    <div className="surface-sea relative mx-auto w-full max-w-[340px] md:max-w-[440px]">
      {/* The arch. `rounded-t-full` makes the top a half circle. It rises once
          when the page loads (animate-rise, see app/globals.css). */}
      <div className="animate-rise rounded-t-full bg-sea px-3.5 pb-3.5 pt-3.5 md:px-[18px] md:pb-[18px] md:pt-[18px]">
        {/* The inner frame line (the carved door frame) + the map box. */}
        <div
          role="group"
          aria-label={m.aria}
          className="relative aspect-[2/3] overflow-hidden rounded-t-full border-2 border-b-0 border-sea-grout md:aspect-[20/27]"
        >
          {/* Below the surface: a darker green zone with a dashed top edge. */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 border-t-2 border-dashed border-sea-grout bg-sea-under"
            style={{ top: `${SURFACE_Y}%` }}
          />

          {/* The lines. `preserveAspectRatio="none"` lets the drawing stretch
              to the box, so percent positions stay true. */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 540"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
            fill="none"
          >
            {WIRES.map((wire) => (
              <g key={wire.d}>
                {/* A faint solid line... */}
                <path
                  d={wire.d}
                  className="stroke-on-sea-soft opacity-40"
                  strokeWidth="2"
                />
                {/* ...with moving dashes on top, to show things flowing. */}
                <path
                  d={wire.d}
                  className={`stroke-on-sea ${
                    wire.slow ? "animate-flow-slow" : "animate-flow"
                  }`}
                  strokeWidth="3"
                  strokeDasharray="3 9"
                  strokeLinecap="round"
                />
              </g>
            ))}
            {/* Traveling dots. Hidden when the visitor asked for less motion. */}
            {PACKETS.map((packet) => (
              <circle
                key={packet.path}
                r="5"
                className="fill-sun motion-reduce:hidden"
              >
                <animateMotion
                  dur={packet.dur}
                  begin={packet.begin}
                  repeatCount="indefinite"
                  path={packet.path}
                />
              </circle>
            ))}
          </svg>

          {/* The two zone names, just above and just below the dashed line. */}
          <span
            className="absolute start-3 max-w-[42%] text-balance text-[12.5px] leading-tight text-on-sea-soft md:start-4 md:text-sm"
            style={{ bottom: `calc(${100 - SURFACE_Y}% + 6px)` }}
          >
            {m.zoneTop}
          </span>
          <span
            className="absolute start-3 max-w-[42%] text-balance text-[12.5px] font-medium leading-tight text-on-sea md:start-4 md:text-sm"
            style={{ top: `calc(${SURFACE_Y}% + 8px)` }}
          >
            {m.zoneBottom}
          </span>

          {/* The nodes. Hover, keyboard focus, and tap all select a node.
              They are pressable, so they are fully round. Idle nodes are light
              (white with green text) in both themes; the selected one is cream. */}
          {NODES.map((node, i) => {
            const isActive = active === i;
            return (
              <button
                key={i}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                // left/top place the node's center; the translate classes
                // shift it back by half its own size so it is truly centered.
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className={`absolute flex min-h-[46px] -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border-2 py-1 pe-3 ps-1.5 text-[13.5px] max-[359px]:ps-3 font-medium leading-tight transition-colors duration-150 md:min-h-[52px] md:gap-2 md:pe-4 md:ps-2 md:text-[15px] ${
                  isActive
                    ? "border-sun bg-sun text-on-sun"
                    : "border-transparent bg-on-sea text-sea"
                }`}
              >
                {/* The small icon. On very small phones (under 360px) it is
                    hidden so the words still fit inside the arch. */}
                <span
                  className={`grid h-[26px] w-[26px] shrink-0 place-items-center max-[359px]:hidden md:h-8 md:w-8 ${
                    isActive ? "text-on-sun" : "text-sea"
                  }`}
                >
                  <svg
                    className="h-4 w-4 md:h-5 md:w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {node.icon}
                  </svg>
                </span>
                {m.nodes[i].label}
              </button>
            );
          })}
        </div>
        {/* The plate. It sits inside the arch, at its base, like a step
            at the door. It says what the selected part does.
            `aria-live` makes screen readers read the new text when it changes.
            The min-height keeps the plate the same size for short and long
            texts, so nothing jumps. */}
        <p
          aria-live="polite"
          className="mt-3.5 flex min-h-[108px] flex-col justify-center bg-sun px-4 py-3 text-[14.5px] font-normal leading-snug text-on-sun md:mt-[18px] md:min-h-[96px] md:px-[18px] md:text-[15px]"
        >
          <strong className="font-semibold">{plateTitle}</strong>
          <span>{plateBody}</span>
        </p>
      </div>

    </div>
  );
}
