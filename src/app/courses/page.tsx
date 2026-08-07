import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { CourseCatalogue } from "@/components/sections/CourseCatalogue";
import { Features } from "@/components/sections/Features";
import { CtaBand } from "@/components/sections/CtaBand";
import { courses } from "@/lib/data";
import type { Feature } from "@/lib/types";

export const metadata: Metadata = {
  title: "Courses & Programmes",
  description:
    "Browse every MBIF programme: Qur'an, syntax (naḥw), morphology (ṣarf), rhetoric (balāghah) and prosody (ʿarūḍ), taught live online.",
};

const howCoursesRun: Feature[] = [
  {
    title: "Three terms a year",
    description:
      "Autumn, spring and summer terms of 10–12 weeks, with breaks around Ramadan and both Eids. One-to-one programmes run year-round.",
    icon: "calendar",
  },
  {
    title: "Live, not pre-recorded",
    description:
      "Every session is taught live so students can recite and ask questions. Recordings are made available afterwards for revision.",
    icon: "video",
  },
  {
    title: "Two-week settling-in period",
    description:
      "If a new course is not the right fit within the first two weeks, we will move the student to another class or level until it is.",
    icon: "check",
  },
];

export default function CoursesPage() {
  return (
    <>
      <PageHeader
        title="Courses & programmes"
        description={`${courses.length} disciplines, each taught from its established text. Every course has published levels, a fixed timetable and a certificate on completion.`}
        breadcrumb="Courses"
      />

      <CourseCatalogue />

      <Features
        eyebrow="Good to know"
        title="How our courses run"
        items={howCoursesRun}
        background="raised"
      />

      <CtaBand
        eyebrow="Not sure which level?"
        title="Book a free assessment call"
        description="Twenty minutes with one of our teachers is usually all it takes to find the right starting point."
        primaryLabel="Apply now"
        primaryHref="/admissions"
        secondaryLabel="Ask a question"
        secondaryHref="/contact"
      />
    </>
  );
}
