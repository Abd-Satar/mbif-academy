"use client";

import { useEffect, useState } from "react";
import type { Swiper as SwiperClass } from "swiper";
import { cn } from "@/lib/utils";

interface CarouselArrowsProps {
  swiper: SwiperClass | null;
  /** Names the carousel for screen readers, e.g. "featured courses". */
  label: string;
  /** `light` for placement on the permanently dark bands. */
  tone?: "auto" | "light";
  className?: string;
}

interface NavState {
  /** Swiper sets this when every slide already fits, so there is nothing to
   *  scroll to and the arrows would do nothing at all. */
  locked: boolean;
  atStart: boolean;
  atEnd: boolean;
}

/**
 * Previous/next controls rendered as real buttons rather than Swiper's own
 * divs, so they are focusable, labelled and keyboard-operable. Swiper's
 * built-in nav elements are hidden in globals.css.
 *
 * The buttons follow the carousel's actual state: they disappear entirely
 * when every slide fits, and each one disables at its end of a non-looping
 * carousel. Otherwise a visitor is offered a control that does nothing.
 */
export function CarouselArrows({
  swiper,
  label,
  tone = "auto",
  className,
}: CarouselArrowsProps) {
  const [nav, setNav] = useState<NavState>({
    locked: false,
    atStart: true,
    atEnd: false,
  });

  useEffect(() => {
    if (!swiper || swiper.destroyed) return;

    const sync = () => {
      if (swiper.destroyed) return;
      setNav({
        locked: Boolean(swiper.isLocked),
        // A looping carousel is never at an end.
        atStart: !swiper.params.loop && swiper.isBeginning,
        atEnd: !swiper.params.loop && swiper.isEnd,
      });
    };

    sync();
    // `resize` and `breakpoint` matter because slidesPerView changes with the
    // viewport, which is what decides whether the carousel is locked.
    const events = ["slideChange", "resize", "breakpoint", "update", "observerUpdate"] as const;
    events.forEach((e) => swiper.on(e, sync));
    return () => {
      if (swiper.destroyed) return;
      events.forEach((e) => swiper.off(e, sync));
    };
  }, [swiper]);

  if (nav.locked) return null;

  const buttonClass = cn(
    "grid h-11 w-11 place-items-center rounded-full border transition-all duration-300",
    "hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-40",
    tone === "light"
      ? "border-white/25 bg-white/10 text-cream-50 hover:border-cream-400 hover:bg-white/20"
      : "border-line bg-card text-ink hover:border-secondary-600 hover:bg-secondary-600 hover:text-white",
  );

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <button
        type="button"
        className={buttonClass}
        aria-label={`Previous ${label}`}
        onClick={() => swiper?.slidePrev()}
        disabled={!swiper || nav.atStart}
      >
        <Chevron className="rotate-180" />
      </button>
      <button
        type="button"
        className={buttonClass}
        aria-label={`Next ${label}`}
        onClick={() => swiper?.slideNext()}
        disabled={!swiper || nav.atEnd}
      >
        <Chevron />
      </button>
    </div>
  );
}

function Chevron({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-4 w-4", className)}
      aria-hidden="true"
    >
      <polyline points="9 6 15 12 9 18" />
    </svg>
  );
}
