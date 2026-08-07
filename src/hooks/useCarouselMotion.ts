"use client";

import { useEffect } from "react";
import type { Swiper as SwiperClass } from "swiper";
import { useReducedMotion } from "./useReducedMotion";

/**
 * Stops carousel autoplay for visitors who ask for reduced motion.
 *
 * The preference only resolves after hydration (see `useReducedMotion`), by
 * which point Swiper has already been constructed with autoplay running — and
 * it does not reconfigure itself when the `autoplay` prop changes. So the
 * carousel is always built with autoplay and switched off imperatively here.
 *
 * Pass the instance captured from Swiper's `onSwiper` callback.
 */
export function useCarouselMotion(swiper: SwiperClass | null) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!swiper || swiper.destroyed || !swiper.autoplay) return;

    if (reduceMotion) {
      swiper.autoplay.stop();
    } else if (!swiper.autoplay.running) {
      swiper.autoplay.start();
    }
  }, [swiper, reduceMotion]);

  return reduceMotion;
}
