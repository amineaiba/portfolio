// -----------------------------------------------------------------------------
// SINGLE PLACE TO EDIT YOUR PERSONAL INFO (name, email, links).
// Translatable text (headings, paragraphs, buttons) lives in
// lib/i18n/dictionaries.ts instead.
// -----------------------------------------------------------------------------

// The keys available under t.nav — kept in sync with the dictionary.
export type NavKey = "services" | "work" | "process" | "about" | "faq";

export const siteConfig = {
  name: "Amine Aiba",

  // The canonical domain: every SEO link (canonical, hreflang, sitemap) uses it.
  // shortcut: free Vercel address for now, switch to https://amineaiba.dev once it is bought.
  url: "https://amineaiba.vercel.app",

  // Public email shown in the contact section.
  email: "amineaiba75@gmail.com",

  // WhatsApp number: international format, digits only, no "+" or spaces.
  // Every WhatsApp button opens a chat with this number.
  whatsapp: "213561563164",
  // The same number, written for people to read.
  whatsappDisplay: "+213 561 56 31 64",

  // Social / profile links.
  links: {
    github: "https://github.com/amineaiba",
    instagram: "https://www.instagram.com/amine__aiba/",
  },

  // Shown in the About card, one row per group. Group names live in the
  // dictionary (about.toolGroups), in the same order.
  tools: [
    ["LangGraph", "Pydantic AI", "Gemini"],
    ["Python", "FastAPI", "Django", "PostgreSQL", "Redis"],
    ["React", "Docker"],
  ],

  // Nav items: `key` picks the label from the translations (t.nav[key]),
  // `href` is the section it scrolls to. They start with "/" so they also
  // work from a project page.
  nav: [
    { key: "services", href: "/#services" },
    { key: "work", href: "/#work" },
    { key: "process", href: "/#process" },
    { key: "about", href: "/#about" },
    { key: "faq", href: "/#faq" },
  ] as { key: NavKey; href: string }[],
};

export type SiteConfig = typeof siteConfig;
