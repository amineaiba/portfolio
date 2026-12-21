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

---

## Deploy (Vercel)

Vercel is connected to this repo. No environment variables needed.

- Each pull request gets a build and a preview link.
- Each merge to `main` goes live at https://amineaiba.vercel.app.

---

## Structure

```
middleware.ts            # language URLs: / (English), /fr, /ar
app/
  [lang]/layout.tsx      # fonts + page shell + <html lang/dir>
  [lang]/page.tsx        # the home page: sections in order
  [lang]/work/[slug]/    # one page per project
  [lang]/not-found.tsx   # the 404 page
  [lang]/opengraph-image.tsx  # the share picture
  sitemap.ts, robots.ts  # for search engines
  globals.css            # colors, fonts, shared classes
components/              # one file per section + ProjectPage, ProjectVisual
lib/
  siteConfig.ts          # your personal info (single edit point)
  seo.ts                 # canonical + hreflang + share tags per page
  projects.ts            # language-neutral project data
  i18n/dictionaries.ts   # all text in three languages
public/images/           # photo and screenshots
```
