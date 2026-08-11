import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CourseCard } from "@/components/ui/CourseCard";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { courses } from "@/lib/data";

/**
 * The full catalogue. The Foundation teaches one course per discipline, so
 * there is no category filter — filtering five courses by their five distinct
 * disciplines would only ever narrow the grid to a single card.
 */
export function CourseCatalogue() {
  return (
    <section className="bg-surface py-14 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="The curriculum"
          title="Five disciplines, one course each"
          description="The Qur'an first, then the disciplines that open it: syntax and morphology before rhetoric and prosody."
          className="mb-10 sm:mb-14"
        />

        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <StaggerItem key={course.slug} className="h-full" zoom>
              <CourseCard course={course} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
