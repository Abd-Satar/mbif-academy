"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCarouselMotion } from "@/hooks/useCarouselMotion";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  A11y,
  Autoplay,
  EffectCreative,
  Keyboard,
  Pagination,
} from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CarouselArrows } from "@/components/ui/CarouselArrows";
import { courses, heroSlides } from "@/lib/data";

const heroProof = [
  { value: "100+", label: "Students taught" },
  { value: "8", label: "Countries represented" },
  { value: "5", label: "Disciplines taught" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

export function Hero() {
  const preview = courses.slice(0, 5);
  const [swiper, setSwiper] = useState<SwiperClass | null>(null);
  // Autoplay is switched off imperatively for reduced-motion visitors.
  useCarouselMotion(swiper);

  return (
    <section className="relative isolate overflow-hidden bg-surface pt-28 pb-14 text-ink sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-28">
      {/* A single flat fill with the geometric field over it — the blurred
          colour blooms were removed because they read as a gradient. */}
      <div
        className="bg-geometric pointer-events-none absolute inset-0 -z-10 opacity-[0.22] dark:opacity-[0.10]"
        aria-hidden="true"
      />

      <Container>
        <div className="grid items-center gap-10 sm:gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
          {/* min-w-0: grid items default to min-width:auto, which would let the
              headline's intrinsic width widen the column and push the card out. */}
          <div className="min-w-0">
            <Swiper
              modules={[Autoplay, Pagination, Keyboard, A11y, EffectCreative]}
              // The outgoing slide drifts left and fades under the incoming
              // one, which arrives from the right — a carousel movement rather
              // than the cross-fade this used to do, where nothing travelled.
              effect="creative"
              creativeEffect={{
                limitProgress: 1,
                // The outgoing slide clears the full width as it fades. A
                // shorter travel leaves both headlines stacked in the same
                // space mid-transition, which reads as a smear.
                prev: { translate: ["-100%", 0, 0], opacity: 0 },
                next: { translate: ["100%", 0, 0], opacity: 0 },
              }}
              slidesPerView={1}
              loop
              speed={750}
              // Slides differ in copy length; without this the band is sized to
              // the tallest one and short slides float in dead space.
              autoHeight
              keyboard={{ enabled: true }}
              onSwiper={setSwiper}
              autoplay={{
                delay: 6500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              pagination={{ clickable: true }}
              a11y={{
                prevSlideMessage: "Previous highlight",
                nextSlideMessage: "Next highlight",
                paginationBulletMessage: "Go to highlight {{index}}",
              }}
              className="mbif-swiper !pb-9 sm:!pb-12"
              aria-label="Academy highlights"
            >
              {heroSlides.map((slide, index) => (
                <SwiperSlide key={slide.titleAccent}>
                  {/* Staggered once on mount only. Re-running it per slide
                      change would fade the copy in on top of the carousel's
                      own movement, so the text lagged behind its own slide. */}
                  <motion.div
                    initial="hidden"
                    animate="visible"
                    transition={{ staggerChildren: 0.09 }}
                  >
                    <motion.p
                      variants={fadeUp}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-line bg-card py-1.5 pr-4 pl-1.5 text-sm shadow-soft"
                    >
                      <span className="rounded-full bg-secondary-600 px-2.5 py-0.5 text-[0.68rem] font-bold tracking-wider text-white uppercase">
                        MBIF
                      </span>
                      <span className="text-ink/75">{slide.eyebrow}</span>
                    </motion.p>

                    <motion.p
                      variants={fadeUp}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      lang="ar"
                      // RTL flow is preserved for shaping; the line is aligned
                      // left so it stacks with the rest of the LTR column.
                      className="font-arabic-display mb-1 text-left text-2xl text-accent sm:text-3xl"
                    >
                      {slide.arabic}
                    </motion.p>
                    <motion.p
                      variants={fadeUp}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      className="mb-4 text-xs text-ink/65 italic"
                    >
                      {slide.arabicMeaning}
                    </motion.p>

                    {/* Only the first slide carries the page's <h1>; the rest are
                        <h2> so the heading outline stays valid as slides rotate. */}
                    {index === 0 ? (
                      <motion.h1
                        variants={fadeUp}
                        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                        className="text-4xl leading-[1.08] font-bold text-ink sm:text-5xl lg:text-6xl"
                      >
                        {slide.titleStart}{" "}
                        <span className="text-eyebrow">
                          {slide.titleAccent}
                        </span>{" "}
                        {slide.titleEnd}
                      </motion.h1>
                    ) : (
                      <motion.h2
                        variants={fadeUp}
                        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                        className="text-4xl leading-[1.08] font-bold text-ink sm:text-5xl lg:text-6xl"
                      >
                        {slide.titleStart}{" "}
                        <span className="text-eyebrow">
                          {slide.titleAccent}
                        </span>{" "}
                        {slide.titleEnd}
                      </motion.h2>
                    )}

                    <motion.p
                      variants={fadeUp}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      className="mt-6 max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg"
                    >
                      {slide.description}
                    </motion.p>
                  </motion.div>
                </SwiperSlide>
              ))}
            </Swiper>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Button
                href="/admissions"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                Start your application
              </Button>
              <Button
                href="/courses"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                Browse courses
              </Button>
              <CarouselArrows
                swiper={swiper}
                label="highlight"
                className="ml-auto hidden sm:flex"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 grid grid-cols-3 gap-x-4 gap-y-5 border-t border-line pt-7 sm:mt-12 sm:flex sm:flex-wrap sm:gap-x-10 sm:pt-8"
            >
              {heroProof.map((p) => (
                <div key={p.label}>
                  <div className="font-display text-xl font-bold text-accent sm:text-3xl">
                    {p.value}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-ink/65 sm:text-sm">
                    {p.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Floating programme card */}
          <motion.aside
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            // A solid brand-blue panel. primary-800 rather than the darkest
            // navy so it still separates from the hero in dark mode, where the
            // surface behind it is itself dark.
            className="rounded-3xl border border-white/10 bg-primary-800 p-5 shadow-lift sm:p-7"
          >
            <h2 className="mb-6 text-xs font-bold tracking-[0.16em] text-cream-400 uppercase">
              Popular programmes
            </h2>

            <ul className="flex flex-col gap-2.5">
              <AnimatePresence>
                {preview.map((course, i) => (
                  <motion.li
                    key={course.slug}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.45 + i * 0.08, duration: 0.5 }}
                    whileHover={{ x: 5 }}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.07] px-4 py-3.5 transition-colors hover:border-white/25 hover:bg-white/[0.14]"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-white">
                        {course.title}
                      </span>
                      <span className="mt-0.5 block text-xs text-cream-100/70">
                        {course.classSize} · {course.schedule}
                      </span>
                    </span>
                    <span className="shrink-0 rounded-full bg-cream-400/20 px-2.5 py-1 text-[0.68rem] font-bold text-cream-200">
                      {course.ageRange}
                    </span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </motion.aside>
        </div>
      </Container>
    </section>
  );
}
