import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import type { Feature } from "@/lib/types";

interface FeaturesProps {
  eyebrow: string;
  title: string;
  description?: string;
  items: Feature[];
  /** `raised` picks the alternating band colour so neighbouring sections differ. */
  background?: "raised" | "surface";
}

export function Features({
  eyebrow,
  title,
  description,
  items,
  background = "surface",
}: FeaturesProps) {
  return (
    <section
      className={
        background === "raised"
          ? "bg-raised py-24 lg:py-28"
          : "bg-surface py-24 lg:py-28"
      }
    >
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          className="mb-14"
        />

        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <StaggerItem key={item.title} className="h-full">
              <article className="group flex h-full flex-col rounded-3xl border border-line bg-card p-7 shadow-soft transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-line-strong hover:shadow-card">
                <span
                  className={
                    "mb-5 grid h-12 w-12 place-items-center rounded-2xl transition-transform duration-500 group-hover:scale-110 " +
                    (i % 3 === 1
                      ? "bg-secondary-50 text-secondary-600 dark:bg-secondary-950/60 dark:text-secondary-300"
                      : i % 3 === 2
                        ? "bg-cream-100 text-cream-700 dark:bg-cream-900/30 dark:text-cream-300"
                        : "bg-primary-50 text-primary-700 dark:bg-primary-900/60 dark:text-primary-300")
                  }
                >
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>

                <h3 className="font-display text-lg font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/70">
                  {item.description}
                </p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
