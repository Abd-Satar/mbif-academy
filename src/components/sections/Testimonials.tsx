"use client";

import { useState } from "react";
import { useCarouselMotion } from "@/hooks/useCarouselMotion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Keyboard, A11y } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CarouselArrows } from "@/components/ui/CarouselArrows";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { testimonials } from "@/lib/data";

/**
 * Not currently rendered anywhere: the fictional quotes were removed and
 * `testimonials` is empty. Add real ones to `lib/data.ts` and drop
 * `<Testimonials />` back into a page to bring the section back.
 */
export function Testimonials() {
  const [swiper, setSwiper] = useState<SwiperClass | null>(null);
  // Autoplay is switched off imperatively for reduced-motion visitors.
  useCarouselMotion(swiper);

  // An empty carousel would render a heading over a blank strip.
  if (testimonials.length === 0) return null;

  return (
    <section className="bg-raised py-16 sm:py-24 lg:py-28">
      <Container>
        <div className="mb-9 flex flex-wrap items-end sm:mb-12 justify-between gap-6">
          <SectionHeading
            eyebrow="Student voices"
            title="What our families say"
            description="Testimonials from parents and adult learners studying with us across three continents."
            align="left"
            className="mb-0 max-w-2xl"
          />
          <CarouselArrows
            swiper={swiper}
            label="testimonial"
            className="hidden md:flex"
          />
        </div>

        <Reveal duration={0.7}>
          <Swiper
            modules={[Autoplay, Pagination, Keyboard, A11y]}
            spaceBetween={24}
            slidesPerView={1}
            loop
            grabCursor
            keyboard={{ enabled: true }}
            onSwiper={setSwiper}
            a11y={{
              prevSlideMessage: "Previous testimonial",
              nextSlideMessage: "Next testimonial",
            }}
            autoplay={{
              delay: 5200,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1120: { slidesPerView: 3 },
            }}
            className="mbif-swiper"
            aria-label="Student and parent testimonials"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.name}>
                <figure className="flex h-full flex-col rounded-3xl border border-line bg-card p-7 shadow-soft">
                  {/* role="img" is required for aria-label to be permitted on
                      a generic container — and it reads as one unit. */}
                  <div
                    className="mb-4 flex gap-1 text-cream-500 dark:text-cream-400"
                    role="img"
                    aria-label={`Rated ${t.rating} out of 5`}
                  >
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Icon
                        key={i}
                        name="star"
                        className="h-4 w-4 fill-current"
                        strokeWidth={0}
                      />
                    ))}
                  </div>

                  <blockquote className="flex-1">
                    <p className="text-[0.95rem] leading-relaxed text-ink/80">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </blockquote>

                  <figcaption className="mt-6 flex items-center gap-3.5 border-t border-line pt-5">
                    <span
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary-700 text-sm font-bold text-cream-100 ring-2 ring-cream-400"
                      aria-hidden="true"
                    >
                      {t.initials}
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-ink">
                        {t.name}
                      </span>
                      <span className="block text-xs text-ink/60">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </Container>
    </section>
  );
}
