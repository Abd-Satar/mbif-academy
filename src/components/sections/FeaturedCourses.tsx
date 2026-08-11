"use client";

import { useState } from "react";
import { useCarouselMotion } from "@/hooks/useCarouselMotion";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard, Pagination } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CourseCard } from "@/components/ui/CourseCard";
import { CarouselArrows } from "@/components/ui/CarouselArrows";
import { Reveal } from "@/components/motion/Reveal";
import { courses } from "@/lib/data";

export function FeaturedCourses() {
  const featured = courses.filter((c) => c.featured);
  const [swiper, setSwiper] = useState<SwiperClass | null>(null);
  // Autoplay is switched off imperatively for reduced-motion visitors.
  useCarouselMotion(swiper);

  return (
    <section className="bg-surface py-16 sm:py-24 lg:py-28">
      <Container>
        <div className="mb-9 flex flex-wrap items-end sm:mb-12 justify-between gap-6">
          <SectionHeading
            eyebrow="Programmes"
            title="Featured courses this term"
            description="A snapshot of what is running now. The full catalogue lists every discipline, level and timetable."
            align="left"
            className="mb-0 max-w-2xl"
          />
          <CarouselArrows
            swiper={swiper}
            label="course"
            className="hidden md:flex"
          />
        </div>

        <Reveal duration={0.7}>
          <Swiper
            modules={[Autoplay, Pagination, Keyboard, A11y]}
            spaceBetween={24}
            slidesPerView={1}
            loop={featured.length > 3}
            keyboard={{ enabled: true }}
            grabCursor
            onSwiper={setSwiper}
            autoplay={{
              delay: 4600,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{ clickable: true }}
            a11y={{
              prevSlideMessage: "Previous course",
              nextSlideMessage: "Next course",
            }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="mbif-swiper"
            aria-label="Featured courses"
          >
            {featured.map((course) => (
              <SwiperSlide key={course.slug} className="h-auto">
                <CourseCard course={course} />
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>

        <Reveal className="mt-10 text-center" delay={0.1}>
          <Button href="/courses" size="lg">
            View all {courses.length} courses
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
