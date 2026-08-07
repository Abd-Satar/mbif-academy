"use client";

import { useCallback, useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

/** Kept in sync with the inline theme script in `app/layout.tsx`. */
export const THEME_STORAGE_KEY = "mbif-theme";

const THEME_EVENT = "mbif:themechange";

/**
 * The theme lives outside React — it is a class on <html> that an inline script
 * sets before first paint. Components subscribe to it rather than owning it, so
 * there is no state to seed and nothing to reconcile after hydration.
 */

function readTheme(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
  window.dispatchEvent(new Event(THEME_EVENT));
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  // Follow the OS only while the visitor has made no explicit choice.
  const onMediaChange = (e: MediaQueryListEvent) => {
    if (window.localStorage.getItem(THEME_STORAGE_KEY)) return;
    applyTheme(e.matches ? "dark" : "light");
  };

  // Keep tabs in step when the preference is changed elsewhere.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== THEME_STORAGE_KEY) return;
    if (e.newValue === "dark" || e.newValue === "light") applyTheme(e.newValue);
  };

  window.addEventListener(THEME_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  media.addEventListener("change", onMediaChange);

  return () => {
    window.removeEventListener(THEME_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
    media.removeEventListener("change", onMediaChange);
  };
}

// The server renders the light palette; the inline script has already applied
// the real theme by the time the client subscribes.
const getServerSnapshot = (): Theme => "light";

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, readTheme, getServerSnapshot);

  const setTheme = useCallback((next: Theme) => {
    applyTheme(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Private-mode storage denial must not break the toggle.
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(readTheme() === "dark" ? "light" : "dark");
  }, [setTheme]);

  return { theme, setTheme, toggleTheme };
}
