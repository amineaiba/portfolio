// -----------------------------------------------------------------------------
// SINGLE PLACE TO EDIT YOUR PERSONAL INFO (name, email, links).
// Translatable text (headings, paragraphs, buttons) lives in
// lib/i18n/dictionaries.ts instead.
// -----------------------------------------------------------------------------

// The keys available under t.nav — kept in sync with the dictionary.
export type NavKey =
  | "about"
  | "process"
  | "services"
  | "skills"
  | "projects"
  | "contact";

export const siteConfig = {
  name: "Amine Aiba",

  // The site's public URL. Used for SEO / social-share metadata.
  // TODO Amine: change this to your real domain once deployed
  // (e.g. "https://amineaiba.com" or your Vercel URL).
  url: "https://amineaiba.vercel.app",

  // Public email shown in the contact section + footer.
  email: "amineaiba75@gmail.com",

  // Public phone shown in the contact section.
  phone: "056156364",

  // WhatsApp number: international format, digits only, no "+" or spaces
  // (e.g. "213555000000"). WhatsApp is the main way clients reach you: the
  // hero button, the nav button, the floating phone button and the contact
  // section all open a chat with this number.
  // If you leave it empty (""), all those buttons scroll to the contact form
  // instead, and the floating button hides.
  // TODO Amine: put your real number here. This one is a fake placeholder,
  // so every WhatsApp button opens a dead chat until you change it.
  whatsapp: "213000000000",

  // Social / profile links. Leave a value empty ("") to hide that link.
  // TODO Amine: add your LinkedIn URL when ready.
  links: {
    github: "https://github.com/amineaiba",
    linkedin: "", // e.g. "https://www.linkedin.com/in/your-handle"
  },

  // Used for the browser tab title and SEO description.
  seo: {
    title: "Amine Aiba — Software Engineer",
    description:
      "Software engineer designing and building complete systems — architecture, data models, APIs, and the interface on top.",
  },

  // Nav items: `key` picks the label from the translations (t.nav[key]),
  // `href` is the section it scrolls to. Order here is the order shown, and it
  // follows the order of the sections on the page (see app/page.tsx).
  // "Contact" is not in this list: it is the button at the end of the nav.
  nav: [
    { key: "services", href: "#services" },
    { key: "projects", href: "#projects" },
    { key: "process", href: "#process" },
    { key: "about", href: "#about" },
    { key: "skills", href: "#skills" },
  ] as { key: NavKey; href: string }[],
};

export type SiteConfig = typeof siteConfig;
