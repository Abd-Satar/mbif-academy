"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface ParallaxProps {
  children: React.ReactNode;
  /** Total travel in pixels across the element's full scroll pass.
      Positive drifts upward (faster than the page), negative drifts down. */
  distance?: number;
  className?: string;
}

/**
 * Scroll-linked vertical drift. The offset is driven by the element's own
 * progress through the viewport, so the effect is identical wherever it is
 * used and never depends on absolute page position.
 */
export function Parallax({
  children,
  distance = 60,
  className,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const raw = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  const y = useSpring(raw, { stiffness: 120, damping: 26, restDelta: 0.5 });

  return (
    <div ref={ref} className={cn(className)}>
      <motion.div style={reduceMotion ? undefined : { y }}>
        {children}
      </motion.div>
    </div>
  );
}

interface ParallaxLayerProps {
  /** Travel in pixels; decorative layers usually want a larger number. */
  distance?: number;
  /** Scale up slightly as the section passes — adds depth to background art. */
  zoom?: boolean;
  className?: string;
}

/**
 * Absolutely-positioned decorative layer that drifts as its *nearest scrolling
 * ancestor* passes. Place inside a `relative` section and give it inset/size
 * classes. Always `aria-hidden` — it carries no content.
 */
export function ParallaxLayer({
  distance = 90,
  zoom = false,
  className,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1, 1.08]);

  return (
    <motion.div
      ref={ref}
      style={reduceMotion ? undefined : { y, scale: zoom ? scale : 1 }}
      className={cn("pointer-events-none absolute", className)}
      aria-hidden="true"
    />
  );
}
