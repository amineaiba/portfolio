import type { Config } from "tailwindcss";

// Colors point at the CSS variables defined in app/globals.css, so the same
// class (e.g. bg-base) automatically follows the active theme (dark/light).
const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Page surfaces + text (soft off-white and dark text). (The page background `base` is defined
        // below, under backgroundColor.)
        shade: "var(--shade)",
        field: "var(--field)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        line: "var(--line)",
        // Band surfaces (deep pine green) + text on them. The name `sea` is old;
        // it now means "band color".
        sea: "var(--sea)",
        "sea-deep": "var(--sea-deep)",
        "sea-under": "var(--sea-under)",
        "sea-grout": "var(--sea-grout)",
        "on-sea": "var(--on-sea)",
        "on-sea-soft": "var(--on-sea-soft)",
        // Lemon accent. The name `sun` is old; it now means "the accent".
        sun: "var(--sun)",
        "sun-hover": "var(--sun-hover)",
        "on-sun": "var(--on-sun)",
        // Main button + small colored marks (they change with the theme).
        cta: "var(--cta)",
        "cta-hover": "var(--cta-hover)",
        "on-cta": "var(--on-cta)",
        mark: "var(--mark)",
        danger: "var(--danger)",
      },
      // `base` (the off-white page color) exists ONLY as a background: `bg-base`.
      // Reason: Tailwind already has `text-base` for the normal font size. If
      // `base` were a full color, `text-base` would mean two things at once.
      backgroundColor: {
        base: "var(--base)",
      },
      // For off-white TEXT on a dark fill (e.g. the active language
      // button), use `text-on-ink`.
      textColor: {
        "on-ink": "var(--base)",
      },
      fontFamily: {
        // One family for everything: Readex Pro (Latin + Arabic).
        // Set by next/font in app/layout.tsx.
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "73.75rem", // 1180px — the page's content width
      },
      animation: {
        rise: "rise 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both",
        flow: "flow 1.6s linear infinite",
        "flow-slow": "flow 2.6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
