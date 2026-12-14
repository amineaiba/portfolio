# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Single-page personal portfolio for Amine Aiba (software engineer), built to convert visitors into freelance clients. Next.js App Router + TypeScript + Tailwind. No test suite.

## Commands

```bash
npm run dev     # dev server at http://localhost:3000
npm run build   # production build — also the only type-check (tsc runs here)
npm run start   # serve the production build
npm run lint    # eslint (next lint)
```

There is no test runner. To type-check, run `npm run build`.

## Reader-first constraint (important)

Amine is learning React through this project and must be able to read, understand, and correct the components himself. Favor straightforward, well-structured components over abstractions or patterns a beginner wouldn't recognize. Comment non-obvious logic. Match the existing heavy-comment style — most files open with a block comment explaining their role.

## Architecture

### Content vs. code separation
Most changes are **data edits, not component edits.** Text and data live in dedicated files; components are mostly presentational and read from them.

- `lib/siteConfig.ts` — personal info only: name, email, phone, links, SEO, nav order. Single edit point for these.
- `lib/i18n/dictionaries.ts` — **all** user-facing translatable text, in three languages (`en`, `fr`, `ar`). The `en` object defines the shape via `type Dictionary = typeof en`; `fr` and `ar` are typed against it, so a missing/misnamed key is a TypeScript error.
- `lib/projects.ts` and `lib/skills.ts` — the **language-neutral** parts (tech tags, links, flags, tool-name strings).

### Index-matching between data and dictionaries (easy to break)
Language-neutral data is paired with its translated text **by array index**, not by id:
- `PROJECTS[i]` (lib/projects.ts) pairs with `projects.items[i]` (dictionaries.ts).
- `SKILLS[i]` (lib/skills.ts) pairs with `skills.groups[i]` (dictionaries.ts).

When adding/removing/reordering a project or skill group, update **both** lists in the same position, in all three languages for the dictionary side. Keep lengths equal.

### Page composition
`app/page.tsx` renders the whole site — each section is one component (`components/*.tsx`), composed in order. Reorder sections by moving lines there, and keep `nav` in `lib/siteConfig.ts` in the same order. `components/Section.tsx` is the shared layout wrapper (`tone` = `base` | `shade` | `sea` picks the background).

One layout rule: `Services` must stay right after `Hero`. The hero arch (`components/SystemMap.tsx`) stands on the deep green Services band. Its cream plate sits inside the arch, at its base.

Motion is used in one place only: the hero map (arch rises once on load, dashes and dots flow along the lines). Sections do not animate on scroll. `components/motion/Reveal.tsx` is no longer used.

### Theme + language (no-flash pattern)
Both theme (`light`/`dark`) and language (`en`/`fr`/`ar`) are client-side, persisted to `localStorage`, and applied to `<html>` (class for theme, `lang`/`dir` for language — Arabic sets `dir="rtl"` and the layout flips automatically).

Key detail: an inline `noFlashScript` in `app/layout.tsx` runs **before paint** to set the saved theme/lang on `<html>`, preventing a flash of the wrong theme/direction. The React providers (`components/ThemeProvider.tsx`, `lib/i18n/LanguageProvider.tsx`) then sync their state to match on mount. If you change how theme/lang are stored, update the pre-paint script AND the provider together. Components read state via the `useTheme()` and `useLanguage()` hooks — `useLanguage()` returns the active dictionary as `t`.

### Styling
The look is "Pine": soft off-white ground, deep pine green used for whole sections (bands), one soft cream accent. The accent has one job: "look here / act now". Light is the default theme; dark is near-black green with the same bands and a cream main button.

Token names `sea` and `sun` are kept for now: `sea*` means "band color" (green) and `sun*` means "the accent" (soft cream).

Tailwind with semantic color tokens defined as CSS variables in `app/globals.css` and mapped in `tailwind.config.ts`: `bg-base`, `bg-shade`, `bg-field`, `text-ink`, `text-muted`, `border-line`, `bg-sea`, `text-on-sea`, `text-on-sea-soft`, `bg-sun`, `text-on-sun`, `text-mark`, `text-danger`. Use these tokens, not raw colors, so both themes work. `base` is a background only (`bg-base`); `text-base` is the Tailwind font size. For off-white text on a dark fill use `text-on-ink`.

Shared component classes live in `app/globals.css`: `wrap` (page container), `section-title` (section `<h2>`), `btn` + `btn-cta` / `btn-ghost` / `btn-sun` / `btn-on-sea` (+ `btn-sm`), `tiles` + `tiles-sea` / `tiles-chalk` (tile grid with visible joints), `surface-sea` (cream focus ring on green).

One font for everything: Readex Pro from `next/font` in `app/layout.tsx` (it has Latin and Arabic letters), exposed as `--font-sans`. No serif, no monospace.

Rules to keep the design clean: round = you can press it (`rounded-full`), square = content (no radius), except the hero arch (the focus ring has no radius of its own); no uppercase tracked labels, no numbered section labels, no hover-lift, no shadows, no gradients. Use logical utilities (`ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`, `border-s-`) so Arabic flips by itself.

### Contact form
Form posts to `app/api/contact/route.ts` (a real backend route, not a third-party service). **Works with no config**: without `RESEND_API_KEY` + `CONTACT_TO_EMAIL` it logs the submission to the terminal and returns success, so the form is usable in dev. With those env vars set it sends via Resend. See `.env.example`.

## Positioning / copy rules

The site's whole framing is "software engineer, not app developer" — engineering credibility first. When writing copy: professional, direct, plain-spoken; no marketing fluff or buzzwords. The flagship project card leads with engineering **decisions**, then the **result**. Don't invent biographical details — the About section and several project cards are intentional `TODO` placeholders for Amine to fill in himself.
