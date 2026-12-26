"use client";

import { useState } from "react";

/*
  The light/dark switch.

  How it works, in plain English:
  1. The whole site's colours are CSS variables (see globals.css).
  2. Adding the class "dark" to the <html> element swaps those
     variables to their dark values, so everything recolours at once.
  3. Clicking this button adds or removes that class, and saves the
     choice in localStorage so the site remembers it next visit.
  4. The small script in layout.tsx applies the saved choice before
     the page paints, so there is no flash of the wrong theme.
*/
export default function ThemeToggle() {
  /*
    Start from whatever theme the layout script already applied.
    The server cannot know the visitor's theme, so this first value
    can differ between server and browser — suppressHydrationWarning
    on the button below tells React that is expected here.
  */
  const [isDark, setIsDark] = useState(
    () =>
      typeof document !== "undefined" &&
      document.documentElement.classList.contains("dark"),
  );

  function toggleTheme() {
    const nextIsDark = !isDark;
    document.documentElement.classList.toggle("dark", nextIsDark);
    try {
      localStorage.setItem("theme", nextIsDark ? "dark" : "light");
    } catch {
      /* Storage can be blocked in some browsers; the toggle still works. */
    }
    setIsDark(nextIsDark);
  }

  return (
    <button
      type="button"
      suppressHydrationWarning
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-surface text-ink transition-transform hover:-rotate-12 hover:bg-accent hover:text-accent-ink"
    >
      {/* Moon shows in light mode, sun shows in dark mode.
          The dark: classes handle the swap, no JavaScript needed. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5 dark:hidden"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="hidden h-5 w-5 dark:block"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
    </button>
  );
}
