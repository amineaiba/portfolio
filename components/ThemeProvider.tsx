"use client";

import { createContext, useContext, useEffect, useState } from "react";

// Simple theme handling: "light" (default) or "dark".
// The choice is saved in localStorage so it sticks between visits.
// A small script in app/[lang]/layout.tsx applies the saved theme before the page
// paints, which prevents a flash of the wrong theme on first load.

type Theme = "dark" | "light";

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Start from the server default ("light"). We correct it after mount from the
  // saved value. `ready` gates the write effect so it can't run — and overwrite
  // the saved preference with this default — before the read below has synced.
  const [theme, setTheme] = useState<Theme>("light");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
    }
    setReady(true);
  }, []);

  // Whenever the theme changes, update the <html> class + save it. Skipped until
  // the read above has run, so we never clobber a saved "dark" with the default.
  useEffect(() => {
    if (!ready) return;
    const root = document.documentElement;
    root.classList.toggle("light", theme === "light");
    root.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme, ready]);

  function toggleTheme() {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Hook used by components to read/toggle the theme.
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
