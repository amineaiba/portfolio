# Portfolio — Amine Aiba

Personal portfolio website: a home page plus one page per project. It shows my
work as a software and AI engineer, and it is built to turn visitors into
clients. WhatsApp is the main way to reach me.

Built with **Next.js (App Router)**, **TypeScript** and **Tailwind CSS**.
Three languages (English, French, Arabic), light and dark theme.

---

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

Other commands:

```bash
npm run build   # production build (also catches type errors)
npm run start   # run the production build
```

---

## Where to edit content

Most changes are data edits. You rarely need to touch the components.

| What you want to change                   | File to edit                   |
| ----------------------------------------- | ------------------------------ |
| Name, email, WhatsApp, social links       | `lib/siteConfig.ts`            |
| All text, in EN / FR / AR                 | `lib/i18n/dictionaries.ts`     |
| Project tags, links, pictures             | `lib/projects.ts`              |
| Colors (light and dark)                   | `app/globals.css`              |
| Images                                    | `public/images/`               |

### Still to fill in

- **Telegram**: add your link in `lib/siteConfig.ts` (`links.telegram`).
- **Domain**: set your real URL in `lib/siteConfig.ts` (`url`).

---

## Deploy (Vercel)

Push to GitHub and import the repo at https://vercel.com. No environment
variables needed.

---

## Structure

```
app/
  layout.tsx             # fonts + page shell + SEO metadata
  page.tsx               # the home page: sections in order
  work/[slug]/page.tsx   # one page per project
  globals.css            # colors, fonts, shared classes
components/              # one file per section + ProjectPage, ProjectVisual
lib/
  siteConfig.ts          # your personal info (single edit point)
  projects.ts            # language-neutral project data
  i18n/dictionaries.ts   # all text in three languages
public/images/           # photo and screenshots
```
