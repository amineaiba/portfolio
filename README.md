# Portfolio — Amine Aiba

Personal portfolio website. A single-page Next.js site presenting engineering
work and services, built to convert visitors into freelance clients.

Built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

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
npm run lint    # lint
```

---

## Where to edit content

Most changes are data edits — you rarely need to touch the components.

| What you want to change            | File to edit                                   |
| ---------------------------------- | ---------------------------------------------- |
| Name, email, links, positioning    | `lib/siteConfig.ts`                            |
| Projects (cards)                   | `lib/projects.ts`                              |
| Your "About" intro                 | `components/About.tsx` (marked TODO)           |
| "How I Work" steps                 | `components/Process.tsx`                        |
| Services text                      | `components/Services.tsx`                       |
| Colors / fonts (design tokens)     | `tailwind.config.ts`                           |

### Still to fill in

- **About** — write your intro in your own voice (`components/About.tsx`).
- **Projects** — the three cards in `lib/projects.ts` have `TODO` placeholder
  copy. Replace each `detail` with real, decisions-first text. Set a project's
  `live` URL if it's deployed.
- **LinkedIn** — add your URL in `lib/siteConfig.ts` (`links.linkedin`).

---

## Contact form email (Resend)

The contact form posts to a real backend route at `app/api/contact/route.ts`.

**It works without any setup** — with no API key, submissions are logged to the
terminal instead of emailed, so you can develop the form freely.

To actually receive emails:

1. Create a free account at https://resend.com and get an API key.
2. Copy `.env.example` to `.env.local` and fill in:
   ```
   RESEND_API_KEY=your_key_here
   CONTACT_TO_EMAIL=amineaiba75@gmail.com
   CONTACT_FROM_EMAIL=onboarding@resend.dev
   ```
   `onboarding@resend.dev` is Resend's sandbox sender. Once you verify your own
   domain in Resend, change `CONTACT_FROM_EMAIL` to an address on that domain.

---

## Deploy (Vercel)

Push to GitHub and import the repo at https://vercel.com. Add the same
environment variables (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`,
`CONTACT_FROM_EMAIL`) in the Vercel project settings. No other config needed.

---

## Structure

```
app/
  layout.tsx            # fonts + page shell + SEO metadata
  page.tsx              # composes the sections in order
  globals.css           # base styles + Tailwind
  api/contact/route.ts  # contact form backend (validation + Resend)
components/             # one file per section (Hero, About, Process, ...)
lib/
  siteConfig.ts         # your personal info (single edit point)
  projects.ts           # project cards data
```
