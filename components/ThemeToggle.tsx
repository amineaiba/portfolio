"use client";

import { useTheme } from "./ThemeProvider";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

// A round button that flips between light and dark.
// It shows a moon by day (click = go to dark) and a sun at night.
//
// Both icons are always in the page. CSS picks which one to show, using the
// `dark` class on <html> (Tailwind's `dark:` prefix). This way the right icon
// shows from the first paint, with no flicker while React starts.
export default function ThemeToggle() {
  const { toggleTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={t.controls.toggleTheme}
      title={t.controls.toggleTheme}
      className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line max-sm:border-transparent text-ink transition-colors duration-150 hover:bg-panel"
    >
      {/* Moon — shown in the light theme. */}
      <svg
        className="h-5 w-5 dark:hidden"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
      {/* Sun — shown in the dark theme. */}
      <svg
        className="hidden h-5 w-5 dark:block"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}
