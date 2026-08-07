import Link from "next/link";
import type { Course, CourseCategory } from "@/lib/types";
import { Icon } from "./Icon";
import { cn } from "@/lib/utils";

/** Each category gets its own flat banner colour so the grid reads at a glance. */
const banners: Record<
  CourseCategory,
  { fill: string; icon: Parameters<typeof Icon>[0]["name"] }
> = {
  quran: { fill: "bg-primary-700", icon: "book" },
  syntax: { fill: "bg-primary-600", icon: "pen" },
  morphology: { fill: "bg-primary-900", icon: "chart" },
  rhetoric: { fill: "bg-secondary-800", icon: "message" },
  prosody: { fill: "bg-cream-700", icon: "star" },
};

export function CourseCard({ course }: { course: Course }) {
  const banner = banners[course.category];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card shadow-soft transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-line-strong hover:shadow-lift">
      <div
        className={cn(
          "relative grid aspect-[16/8] place-items-center overflow-hidden",
          banner.fill,
        )}
      >
        <div
          className="bg-geometric-fine absolute inset-0 opacity-20 transition-transform duration-700 group-hover:scale-110"
          aria-hidden="true"
        />
        <Icon
          name={banner.icon}
          className="relative h-11 w-11 text-white/90 transition-transform duration-500 group-hover:scale-110"
          strokeWidth={1.4}
        />
        <span className="absolute top-3.5 left-3.5 rounded-full bg-primary-950/45 px-2.5 py-1 text-[0.65rem] font-bold tracking-wider text-white uppercase backdrop-blur-sm">
          {course.level}
        </span>
        <span className="absolute top-3.5 right-3.5 rounded-full bg-cream-400/90 px-2.5 py-1 text-[0.65rem] font-bold tracking-wider text-primary-950 uppercase">
          {course.ageRange}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-bold text-ink">
          {course.title}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink/70">
          {course.summary}
        </p>

        <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-ink/65">
          <li className="inline-flex items-center gap-1.5">
            <Icon
              name="clock"
              className="h-3.5 w-3.5 text-secondary-600 dark:text-secondary-300"
            />
            {course.schedule}
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Icon
              name="users"
              className="h-3.5 w-3.5 text-secondary-600 dark:text-secondary-300"
            />
            {course.classSize}
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Icon
              name="calendar"
              className="h-3.5 w-3.5 text-secondary-600 dark:text-secondary-300"
            />
            {course.duration}
          </li>
        </ul>

        {/* The level and age range are already on the banner, so the footer
            carries the action alone rather than repeating them. */}
        <div className="mt-6 border-t border-line pt-5">
          <Link
            href="/admissions"
            className="block rounded-full border border-line-strong px-5 py-2.5 text-center text-sm font-semibold text-ink transition-all duration-300 hover:border-secondary-600 hover:bg-secondary-600 hover:text-white"
          >
            Enrol
            <span className="sr-only"> in {course.title}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
