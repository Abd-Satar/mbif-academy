"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Thin reading-progress rail pinned to the very top of the viewport, above the
 * navbar. Purely decorative — hidden from assistive tech.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  // Spring smoothing keeps the bar from jittering on trackpad/momentum scroll.
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-secondary-600"
      aria-hidden="true"
    />
  );
}
