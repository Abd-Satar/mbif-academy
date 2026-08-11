import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  tone?: "dark" | "light";
  className?: string;
}

export function Logo({ tone = "dark", className }: LogoProps) {
  const isLight = tone === "light";

  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-3", className)}
      aria-label="Maj'mahul Bahrain International Foundation — home"
    >
      <span
        className={cn(
          "grid h-10 w-10 shrink-0 place-items-center rounded-xl shadow-soft sm:h-11 sm:w-11",
          "bg-primary-800",
          "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105",
        )}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className="h-6 w-6 text-cream-400"
          aria-hidden="true"
        >
          <path d="M16 3l13 13-13 13L3 16z" />
          <circle cx="16" cy="16" r="4" fill="currentColor" stroke="none" />
        </svg>
      </span>

      <span className="flex flex-col leading-tight">
        <span
          className={cn(
            "font-display text-[0.9rem] font-bold tracking-tight whitespace-nowrap sm:text-[0.98rem]",
            isLight ? "text-white" : "text-ink",
          )}
        >
          Maj&apos;mahul Bahrain
        </span>
        <span
          className={cn(
            "text-[0.58rem] font-semibold tracking-[0.13em] whitespace-nowrap uppercase sm:text-[0.63rem] sm:tracking-[0.15em]",
            isLight ? "text-cream-200/70" : "text-ink/60",
          )}
        >
          International Foundation
        </span>
      </span>
    </Link>
  );
}
