"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const getSnapshot = () => window.matchMedia(QUERY).matches;

// The server cannot know the preference, so it renders the full-motion markup.
// Returning the same value for the hydrating render keeps server and client
// output identical; React then re-renders with the real value.
const getServerSnapshot = () => false;

/**
 * `prefers-reduced-motion`, safe to branch render output on.
 *
 * Framer Motion's own `useReducedMotion` reads the media query during the first
 * client render while the server assumed no preference — so any component that
 * varies its markup (initial transforms, a counter's start value) hydrates with
 * a mismatch and React throws the tree away. This resolves after hydration
 * instead, which costs one extra render and nothing else.
 */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
