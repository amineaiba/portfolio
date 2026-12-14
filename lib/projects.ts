// -----------------------------------------------------------------------------
// LANGUAGE-NEUTRAL PROJECT DATA (slug, tech, links, pictures).
// The text of each project (name, card text, project page) is translated and
// lives in lib/i18n/dictionaries.ts under `projects.items`.
// PROJECTS[i] pairs with projects.items[i] BY INDEX: keep the same order.
// -----------------------------------------------------------------------------

// Which small picture shows on the card (see components/ProjectVisual.tsx):
//   chat     = a WhatsApp chat that plays message by message
//   booking  = a booking card + a live chat card
//   browser  = a real screenshot in a browser frame
//   transfer = a transfer code + the transfer steps
export type VisualKind = "chat" | "booking" | "browser" | "transfer";

export type Shot = { src: string; width: number; height: number };

export type Project = {
  slug: string; // the page address: /work/<slug>
  tags: string[];
  links: { github?: string; live?: string };
  visual: VisualKind;
  // Only for the "browser" visual: the cropped screenshot on the card.
  cardShot?: Shot;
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
    slug: "my-accountant",
    tags: ["Django", "DRF", "Channels", "PostgreSQL", "Redis"],
    links: { github: "https://github.com/amineaiba/my-accountant" },
    visual: "booking",
    shots: [],
  },
  {
    slug: "quotify",
    tags: ["FastAPI", "LangGraph", "Gemini", "pgvector", "React"],
    links: { github: "https://github.com/amineaiba/Quotify" },
    visual: "browser",
    cardShot: { src: "/images/quotify-review-crop.webp", width: 660, height: 560 },
    shots: [
      { src: "/images/quotify-review.webp", width: 1280, height: 800 },
      { src: "/images/quotify-inbox.webp", width: 1280, height: 800 },
      { src: "/images/quotify-catalog.webp", width: 1280, height: 800 },
    ],
  },
  {
    slug: "foton",
    tags: ["Django", "DRF", "PostgreSQL", "Twilio"],
    links: {
      github: "https://github.com/amineaiba/foton",
      live: "https://foton.onrender.com",
    },
    visual: "transfer",
    shots: [],
  },
];

// The small extra project behind "Show more" (no page of its own).
export const MORE_PROJECT = {
  tags: ["FastAPI", "Socket.IO", "PostgreSQL", "Redis"],
  links: {
    github: "https://github.com/amineaiba/realtime_chat_fastapi",
    live: "https://realtime-chat-fastapi.onrender.com/docs",
  },
};
