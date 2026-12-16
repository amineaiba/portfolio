import type { Config } from "tailwindcss";

// Colors point at the CSS variables defined in app/globals.css, so the same
// class (e.g. bg-panel) automatically follows the active theme (dark/light).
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
        panel: "var(--panel)", // warm tint behind pictures
        card: "var(--card)", // small cards inside pictures
        ink: "var(--ink)", // main text
        "ink-soft": "var(--ink-soft)", // slightly lighter text
        muted: "var(--muted)", // secondary text
        line: "var(--line)", // borders
        cta: "var(--cta)", // main button
        "on-cta": "var(--on-cta)", // text on the main button
        ok: "var(--ok)", // green status pill
        "on-ok": "var(--on-ok)",
        warn: "var(--warn)", // orange status pill
        "on-warn": "var(--on-warn)",
        wa: "var(--wa)", // WhatsApp green, only inside the chat pictures
      },
      // `base` (the page color) exists ONLY as a background: `bg-base`.
      // Tailwind already has `text-base` for the normal font size.
      backgroundColor: {
        base: "var(--base)",
      },
      fontFamily: {
        // Set by next/font in app/[lang]/layout.tsx. Arabic swaps both to Readex Pro
        // (see globals.css).
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
