// -----------------------------------------------------------------------------
// SKILLS DATA
// The skill tags are language-neutral (tool names), so they live here as plain
// strings. The GROUP LABELS ("Languages", "Backend", …) are translated and come
// from `skills.groups` in lib/i18n/dictionaries.ts — matched to these lists by
// index (SKILLS[0] belongs to groups[0], and so on).
//
// To edit your skills: change the arrays below. Keep the number of groups (6)
// in sync with `skills.groups` in the dictionaries.
// -----------------------------------------------------------------------------

export const SKILLS: string[][] = [
  ["Python", "Java", "C", "JavaScript"], // Languages
  ["FastAPI", "Django", "DRF", "Spring Boot", "WebSockets"], // Backend
  ["PostgreSQL", "Oracle", "MySQL"], // Databases
  ["React", "HTML5", "CSS3", "JavaScript"], // Frontend
  ["Git", "Docker", "Postman", "Linux / WSL2", "VS Code"], // Tools
  ["LangChain", "RAG", "pgvector"], // Currently exploring
];
