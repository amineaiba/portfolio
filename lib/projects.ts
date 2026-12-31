// -----------------------------------------------------------------------------
// LANGUAGE-NEUTRAL PROJECT DATA (slug, tech, links, pictures).
// The text of each project (name, card text, project page) is translated and
// lives in lib/i18n/dictionaries.ts under `projects.items`.
// PROJECTS[i] pairs with projects.items[i] BY INDEX: keep the same order.
// -----------------------------------------------------------------------------

// Which animated picture shows on the card (see components/ProjectVisual.tsx):
//   chat     = a WhatsApp chat that becomes an order
//   quote    = a quote the owner checks, then an order
//   queue    = a place in line, then "your turn"
//   booking  = a booking card + a live chat card
//   transfer = a transfer code + the transfer steps
export type VisualKind = "chat" | "quote" | "queue" | "booking" | "transfer";

// plain: the image has its own background, so no browser frame around it.
export type Shot = { src: string; width: number; height: number; plain?: boolean };

export type Project = {
  slug: string; // the page address: /work/<slug>
  more?: boolean; // small row behind "2 more projects", not a big card
  tags: string[];
  links: { github?: string };
  visual: VisualKind;
  // Screen recording on the project page. Caption: page.demo in the dictionary.
  demo?: { src: string; poster: string; width: number; height: number };
  // Screenshots on the project page. Captions are in the dictionary
  // (page.shots[i] pairs with shots[i]).
  shots: Shot[];
};

export const PROJECTS: Project[] = [
  {
    slug: "ecomassistant",
    tags: ["Python", "Pydantic AI", "Gemini", "gRPC"],
    links: {}, // team project, the code is private
    visual: "chat",
    shots: [{ src: "/images/ecom-agent.webp", width: 1280, height: 680 }],
  },
  {
    slug: "quotify",
    tags: ["FastAPI", "LangGraph", "Gemini", "pgvector", "React"],
    links: { github: "https://github.com/amineaiba/Quotify" },
    visual: "quote",
    demo: { src: "/videos/quotify.mp4", poster: "/images/quotify-poster.webp", width: 1200, height: 1050 },
    shots: [
      { src: "/images/quotify-review.webp", width: 1920, height: 1200 },
      { src: "/images/quotify-chat.webp", width: 1920, height: 1200 },
      { src: "/images/quotify-orders.webp", width: 1920, height: 1200 },
      { src: "/images/quotify-phones.webp", width: 1935, height: 1356, plain: true },
    ],
  },
  {
    slug: "nextup",
    tags: ["FastAPI", "PostgreSQL", "React", "TypeScript"],
    links: { github: "https://github.com/amineaiba/NextUp" },
    visual: "queue",
    demo: { src: "/videos/nextup.mp4", poster: "/images/nextup-poster.webp", width: 2200, height: 1258 },
    shots: [
      { src: "/images/nextup-phones.webp", width: 2580, height: 1808, plain: true },
      { src: "/images/nextup-tv.webp", width: 1920, height: 1080 },
      { src: "/images/nextup-qr.webp", width: 1920, height: 1200, plain: true },
    ],
  },
  {
    slug: "my-accountant",
    tags: ["Django", "DRF", "Channels", "PostgreSQL", "Redis"],
    links: { github: "https://github.com/amineaiba/my-accountant" },
    visual: "booking",
    shots: [],
  },
  {
    slug: "foton",
    more: true,
    tags: ["Django", "DRF", "PostgreSQL", "Twilio"],
    links: { github: "https://github.com/amineaiba/foton" },
    visual: "transfer",
    shots: [],
  },
];

// The small extra project behind "2 more projects" (no page of its own).
export const MORE_PROJECT = {
  tags: ["FastAPI", "Socket.IO", "PostgreSQL", "Redis"],
  links: { github: "https://github.com/amineaiba/realtime_chat_fastapi" },
};
