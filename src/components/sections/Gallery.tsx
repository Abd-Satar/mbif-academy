"use client";

import { useState } from "react";
import { useCarouselMotion } from "@/hooks/useCarouselMotion";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard, Pagination } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CarouselArrows } from "@/components/ui/CarouselArrows";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { galleryItems } from "@/lib/data";
import type { GalleryItem } from "@/lib/types";
import { cn } from "@/lib/utils";

/* Flat tone fills — one solid colour per card, no gradients. */
const tones: Record<GalleryItem["tone"], string> = {
  brand: "bg-primary-700 text-cream-50",
  crimson: "bg-secondary-700 text-cream-50",
  gold: "bg-cream-600 text-primary-950",
  // primary-900 rather than 950: against the dark theme's own background a
  // near-black card loses its edge entirely.
  deep: "bg-primary-900 text-cream-50",
};

export function Gallery() {
  const [swiper, setSwiper] = useState<SwiperClass | null>(null);
  // Autoplay is switched off imperatively for reduced-motion visitors.
  useCarouselMotion(swiper);

  return (
    <section className="bg-surface py-16 sm:py-24 lg:py-28">
      <Container>
        <div className="mb-9 flex flex-wrap items-end sm:mb-12 justify-between gap-6">
          <SectionHeading
            eyebrow="Academy life"
            title="Inside a term at MBIF"
            description="Circles, ceremonies and the moments in between — a look at how the academy runs across the year."
            align="left"
            className="mb-0 max-w-2xl"
          />
          <CarouselArrows
            swiper={swiper}
            label="gallery item"
            className="hidden md:flex"
          />
        </div>

        <Reveal duration={0.7}>
          <Swiper
            modules={[Autoplay, Pagination, Keyboard, A11y]}
            spaceBetween={20}
            slidesPerView={1.15}
            loop
            centeredSlides={false}
            grabCursor
            keyboard={{ enabled: true }}
            onSwiper={setSwiper}
            autoplay={{
              delay: 3800,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{ clickable: true }}
            a11y={{
              prevSlideMessage: "Previous gallery item",
              nextSlideMessage: "Next gallery item",
            }}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 22 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
              1280: { slidesPerView: 4, spaceBetween: 24 },
            }}
            className="mbif-swiper"
            aria-label="Academy life gallery"
          >
            {galleryItems.map((item) => (
              <SwiperSlide key={item.title}>
                <figure
                  className={cn(
                    "group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-3xl p-6 ring-1 ring-black/5 dark:ring-white/10",
                    "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5",
                    tones[item.tone],
                  )}
                >
                  <div
                    className="bg-geometric-fine absolute inset-0 opacity-[0.14] transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-125"
                    aria-hidden="true"
                  />

                  <Icon
                    name={item.icon}
                    className="absolute top-6 right-6 h-9 w-9 opacity-45 transition-transform duration-500 group-hover:scale-110"
                    strokeWidth={1.3}
                  />

                  <span className="relative mb-3 inline-flex w-fit rounded-full bg-black/20 px-2.5 py-1 text-[0.62rem] font-bold tracking-[0.12em] uppercase backdrop-blur-sm">
                    {item.category}
                  </span>

                  <figcaption className="relative">
                    <h3 className="font-display text-xl leading-tight font-bold">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed opacity-80">
                      {item.caption}
                    </p>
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
