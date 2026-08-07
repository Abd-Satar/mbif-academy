type ClassValue = string | number | null | undefined | false;

/** Minimal class-name joiner. Enough for this project — no runtime deps. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
