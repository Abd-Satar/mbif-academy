"use client";

import { motion, type Variants } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type Direction = "up" | "down" | "left" | "right" | "none";

const offsets: Record<Direction, { x: number; y: number }> = {
  up: { x: 0, y: 28 },
  down: { x: 0, y: -28 },
  left: { x: 34, y: 0 },
  right: { x: -34, y: 0 },
  none: { x: 0, y: 0 },
};

type MotionTagName = "div" | "li" | "section" | "article" | "span";

interface RevealProps {
  children: React.ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  /** Start scaled down and settle to 1 — combine with `direction="none"` for a
      pure zoom, or with a direction for a slide-and-zoom. */
  zoom?: number;
  /** Replay the animation every time the element re-enters the viewport. */
  repeat?: boolean;
  className?: string;
  /** Render as a different element — useful inside <ul> or <section>. */
  as?: MotionTagName;
}

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.6,
  zoom,
  repeat = false,
  className,
  as = "div",
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const offset = offsets[direction];
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={cn(className)}
      initial={
        reduceMotion
          ? { opacity: 0 }
          : { opacity: 0, x: offset.x, y: offset.y, scale: zoom ?? 1 }
      }
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: !repeat, margin: "-80px" }}
      transition={{
        duration: reduceMotion ? 0.2 : duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Zoom-in reveal — a thin wrapper over `Reveal` for the common "scale up from
 * 92%" case, so call sites read as intent rather than as numbers.
 */
export function ZoomIn({
  children,
  scale = 0.92,
  ...props
}: Omit<RevealProps, "zoom" | "direction"> & { scale?: number }) {
  return (
    <Reveal {...props} direction="none" zoom={scale}>
      {children}
    </Reveal>
  );
}

/* Stagger helpers for grids: put <Stagger> on the container and
   <StaggerItem> on each child so delays are computed automatically. */

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Stagger({
  children,
  className,
  as = "div",
  /** Seconds between children — raise it for short lists, lower for long ones. */
  gap = 0.09,
}: {
  children: React.ReactNode;
  className?: string;
  as?: MotionTagName;
  gap?: number;
}) {
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      variants={{
        ...containerVariants,
        visible: { transition: { staggerChildren: gap, delayChildren: 0.05 } },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
    >
      {children}
    </MotionTag>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
  /** Zoom the item in alongside the rise. */
  zoom = false,
}: {
  children: React.ReactNode;
  className?: string;
  as?: MotionTagName;
  zoom?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const MotionTag = motion[as];

  const variants: Variants = reduceMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : zoom
      ? {
          hidden: { opacity: 0, y: 26, scale: 0.94 },
          visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
          },
        }
      : itemVariants;

  return (
    <MotionTag className={className} variants={variants}>
      {children}
    </MotionTag>
  );
}
