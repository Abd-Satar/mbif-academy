import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { Stats } from "@/components/sections/Stats";
import { FeaturedCourses } from "@/components/sections/FeaturedCourses";
import { Philosophy } from "@/components/sections/Philosophy";
import { Steps } from "@/components/sections/Steps";
import { Founder } from "@/components/sections/Founder";
import { WeeklyVideo } from "@/components/sections/WeeklyVideo";
import { Gallery } from "@/components/sections/Gallery";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { features, homeFaqs } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <Hero />

      <Features
        eyebrow="Why MBIF"
        title="An academy built around the student"
        description="Small classes, teachers who know your name, and a curriculum that takes both revelation and rigour seriously."
        items={features}
        background="raised"
      />

      <Stats />

      <FeaturedCourses />

      <Philosophy background="raised" />

      <Steps background="surface" />

      <Founder background="raised" />

      <WeeklyVideo />

      <Gallery />

      <Faq items={homeFaqs} background="raised" />

      <CtaBand
        eyebrow="Autumn intake"
        title="Places for this term are filling"
        description="Apply today for a free assessment call. Nothing is confirmed until you have met your teacher and agreed a timetable that works."
        primaryLabel="Start your application"
        primaryHref="/admissions"
        secondaryLabel="Talk to admissions"
        secondaryHref="/contact"
      />
    </>
  );
}
