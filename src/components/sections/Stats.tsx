"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Container } from "@/components/ui/Container";
import { stats } from "@/lib/data";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion();
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;

    let frame = 0;
    const duration = 1500;
    const start = performance.now();

    // setState happens inside the rAF callback, never synchronously in the
    // effect body — so this does not cascade renders.
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setAnimated(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, reduceMotion]);

  // Anyone who prefers reduced motion just sees the final figure.
  const display = reduceMotion ? value : animated;

  return (
    <div ref={ref} className="font-display text-4xl font-bold text-cream-400 sm:text-5xl">
      {display.toLocaleString()}
      {suffix}
    </div>
  );
}

export function Stats() {
  return (
    <section className="relative isolate overflow-hidden bg-deep-raised py-14 sm:py-20">
      <div
        className="bg-geometric pointer-events-none absolute inset-0 -z-10 opacity-[0.09]"
        aria-hidden="true"
      />

      <Container>
        <div className="grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <Counter value={stat.value} suffix={stat.suffix} />
              <p className="mt-3 text-sm text-cream-100/65">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
