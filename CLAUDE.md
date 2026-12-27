# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Personal portfolio for Amine Aiba (software and AI engineer): a home page plus one page per project, built to convert visitors into freelance clients. Next.js App Router + TypeScript + Tailwind. No test suite.

## Commands

```bash
npm run dev     # dev server at http://localhost:3000
npm run build   # production build — also the only type-check (tsc runs here)
npm run start   # serve the production build
```

There is no test runner. To type-check, run `npm run build`.

## Reader-first constraint (important)

Amine is learning React through this project and must be able to read, understand, and correct the components himself. Favor straightforward, well-structured components over abstractions or patterns a beginner wouldn't recognize. Comment non-obvious logic. Match the existing heavy-comment style — most files open with a block comment explaining their role.

## Architecture

### Content vs. code separation
Most changes are **data edits, not component edits.** Text and data live in dedicated files; components are mostly presentational and read from them.

- `lib/siteConfig.ts` — personal info only: name, email, phone, links, SEO, nav order. Single edit point for these.
- `lib/i18n/dictionaries.ts` — **all** user-facing translatable text, in three languages (`en`, `fr`, `ar`). The `en` object defines the shape via `type Dictionary = typeof en`; `fr` and `ar` are typed against it, so a missing/misnamed key is a TypeScript error.
- `lib/projects.ts` — the **language-neutral** project parts (slug, tech tags, links, picture kind, screenshots).

### Index-matching between data and dictionaries (easy to break)
Language-neutral data is paired with its translated text **by array index**, not by id:
- `PROJECTS[i]` (lib/projects.ts) pairs with `projects.items[i]` (dictionaries.ts).
- `PROJECTS[i].shots[j]` pairs with `projects.items[i].page.shots[j]` (the caption).

When adding/removing/reordering a project, update **both** lists in the same position, in all three languages for the dictionary side. Keep lengths equal.

### Page composition
`app/[lang]/page.tsx` renders the home page — each section is one component (`components/*.tsx`), composed in order: Hero, Services, Work, How I work, About, FAQ, Contact. Keep `nav` in `lib/siteConfig.ts` in the same order. `components/Section.tsx` is the shared wrapper (heading beside the content, or on top with `wide`; optional small `label`). The client quote (`components/Proof.tsx`) is hidden: do not put it back unless Amine asks.

Project pages: `app/[lang]/work/[slug]/page.tsx` (static, one per slug and language) renders `components/ProjectPage.tsx`: Problem → What I built → Result → Screenshots (only if the project has screenshots). `components/ProjectVisual.tsx` draws the picture on each card and page (chat / booking / browser screenshot / transfer); the pictures stay `dir="ltr"` in Arabic because they look like app screens.

Motion: fades and hover only. The hero fades in once on load, the EcomAssistant chat fades in once when it is on screen, pictures zoom slowly on card hover, and arrows nudge on hover. Everything stops with `prefers-reduced-motion`.

### Language (URL) + theme (no-flash pattern)
Language comes from the URL: `/` is English, `/fr` and `/ar` are the others. Pages live in `app/[lang]/`; `middleware.ts` serves unprefixed paths from `/en` and redirects `/en/*` to the unprefixed URL. The server renders `<html lang dir>` (Arabic is `dir="rtl"`), and `app/[lang]/layout.tsx` passes `lang` and only that language's dictionary to `lib/i18n/LanguageProvider.tsx`. Components read it with `useLanguage()` (`{ lang, t }`). Internal links use `localePath(lang, path)` from `lib/i18n/languages.ts`. SEO tags per page come from `lib/seo.ts`.

Theme (`light`/`dark`) is client-side in `localStorage`. An inline `noFlashScript` in `app/[lang]/layout.tsx` sets it on `<html>` **before paint**, then `components/ThemeProvider.tsx` syncs on mount. Change both together. The language switcher uses plain `<a>` links (full reload) so this script runs and dark mode doesn't flash.

### Styling
The look is "Editorial": cream page, near-black ink, serif headings (Newsreader), Inter for body text. Arabic swaps both fonts to Readex Pro (Newsreader and Inter have no Arabic letters); see `:root[lang="ar"]` in `app/globals.css`. Pictures sit on a warm `panel` box with soft shadows, so the page is calm but not flat. There is no accent color. Warm near-black does that job: the main button (cream at night), the services panel and the closing contact band. The `band` class makes a dark area: it swaps the color variables, so text, lines and buttons inside turn light by themselves.

Colors are CSS variables in `app/globals.css` (light on `:root`, dark on `:root.dark`), mapped in `tailwind.config.ts`: `bg-base`, `bg-panel`, `bg-card`, `text-ink`, `text-ink-soft`, `text-muted`, `border-line`, `bg-cta`/`text-on-cta`, `ok`/`warn` pills, `wa` (WhatsApp green, only inside chat pictures). Use these tokens, not raw colors, so both themes work.

Shared classes live in `app/globals.css`: `wrap`, `band`, `section-title`, `btn` + `btn-main` / `btn-line` / `btn-sm`, `link`, `link-row` (full-width link on phones), `arrow`, `plus` (open/close icon), `stack` (two shifted tiles), `visual` (+ `visual-bleed`), `browser`, `tile`, `pill`, `chat`, `msg`.

Phones: project pictures and the open service panel touch the screen edge (negative margins cancel the 20px side padding of `wrap`). Keep it that way: it makes them as big as possible. The hero photo stays medium (Amine's choice: the work matters more than the photo).

Rules: round = you can press it (`rounded-full`). Use logical utilities (`ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`) so Arabic flips by itself.

### Contact
No form. Contact is WhatsApp first (all WhatsApp buttons use `components/WhatsAppButton.tsx` with the number in `lib/siteConfig.ts`), then email, GitHub and socials. An empty social link shows "Soon".

## Positioning / copy rules

Software and AI engineer: AI assistants, AI automations, backends. Copy is plain, client-friendly, first person ("I"). Name the result first, put the tech lower down. Only true facts: every number must come from the project repo (tests, eval results). Never claim real-world results the projects do not have. Proof uses real client quotes only.
