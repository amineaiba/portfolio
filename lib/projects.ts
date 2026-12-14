// -----------------------------------------------------------------------------
// PROJECTS DATA (language-neutral)
// Each entry here is the non-text part of a project card: tech tags, links, and
// flags. The card TEXT (name, decisions, result, desc) is translated and lives
// in `projects.items` in lib/i18n/dictionaries.ts — matched to these entries by
// index (PROJECTS[0] pairs with projects.items[0], and so on). Keep both lists
// the same length and order.
//
// FRAMING RULE: the flagship leads with the engineering DECISIONS, then the
// RESULT. Placeholder cards just show a one-line `desc` until you send the
// real project write-up.
// -----------------------------------------------------------------------------

export type ProjectMeta = {
  // Tech stack tags, shown as small mono chips.
  tags: string[];
  // GitHub link. Use "#" as a harmless placeholder until you have the URL.
  github: string;
  // Live demo URL, or null to hide the "Live demo" link.
  live: string | null;
  // The flagship gets the expanded Decisions / Result layout.
  flagship: boolean;
  // Placeholder cards show a "Placeholder" chip + the one-line `desc`.
  placeholder: boolean;
};

export const PROJECTS: ProjectMeta[] = [
  // Flagship — real-time chat (full stack, has a UI + live demo).
  {
    tags: ["FastAPI", "Socket.IO", "PostgreSQL", "Redis", "JWT", "Alembic"],
    github: "https://github.com/amineaiba/realtime_chat_fastapi",
    live: "https://realtime-chat-fastapi.onrender.com/docs",
    flagship: true,
    placeholder: false,
  },
  // my-accountant — two-sided marketplace, real freelance work (backend).
  {
    tags: ["Django", "DRF", "Channels", "PostgreSQL", "Redis"],
    github: "https://github.com/amineaiba/my-accountant",
    live: null,
    flagship: false,
    placeholder: false,
  },
  // foton — cash-agent money transfer, real freelance work (backend).
  {
    tags: ["Django", "DRF", "PostgreSQL", "JWT"],
    github: "https://github.com/amineaiba/foton",
    live: "https://foton.onrender.com",
    flagship: false,
    placeholder: false,
  },
];
