import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { steps } from "@/lib/data";

interface StepsProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  background?: "raised" | "surface";
}

export function Steps({
  eyebrow = "How it works",
  title = "From enquiry to first lesson in four steps",
  description = "Most students are placed and in class within a week of applying.",
  background = "raised",
}: StepsProps) {
  return (
    <section
      className={
        background === "raised"
          ? "bg-raised py-16 sm:py-24 lg:py-28"
          : "bg-surface py-16 sm:py-24 lg:py-28"
      }
    >
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          className="mb-10 sm:mb-16"
        />

        <Stagger className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <StaggerItem key={step.title}>
              <div className="relative pt-16">
                <span className="absolute top-0 left-0 grid h-12 w-12 place-items-center rounded-full bg-brand font-display text-lg font-bold text-on-brand ring-8 ring-brand-soft">
                  {i + 1}
                </span>

                {/* Dashed connector between steps on wide screens. */}
                {i < steps.length - 1 && (
                  <span
                    className="absolute top-6 left-14 hidden w-[calc(100%-2.5rem)] border-t-2 border-dashed border-line-strong lg:block"
                    aria-hidden="true"
                  />
                )}

                <h3 className="font-display text-lg font-bold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/70">
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
