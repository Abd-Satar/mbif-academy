import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { cn } from "@/lib/utils";

const points = [
  {
    title: "Rooted tradition.",
    body: "The Qur'an and the classical Arabic disciplines, taught through their established texts and connected chains of transmission.",
  },
  {
    title: "Contemporary method.",
    body: "Live video classes, digital workbooks and recorded revision.",
  },
  {
    title: "Character first.",
    body: "Adab and akhlāq are assessed alongside academic attainment in every report.",
  },
  {
    title: "Open to all.",
    body: "Students from age six to sixty-plus, beginners and advanced learners alike.",
  },
];

interface PhilosophyProps {
  reverse?: boolean;
  background?: "raised" | "surface";
}

export function Philosophy({
  reverse = false,
  background = "surface",
}: PhilosophyProps) {
  return (
    <section
      className={
        background === "raised"
          ? "bg-raised py-16 sm:py-24 lg:py-28"
          : "bg-surface py-16 sm:py-24 lg:py-28"
      }
    >
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <Reveal direction={reverse ? "left" : "right"} className={cn(reverse && "lg:order-2")}>
            <p className="mb-4 flex items-center gap-3 text-xs font-bold tracking-[0.18em] text-eyebrow uppercase">
              <span className="h-px w-7 bg-current" aria-hidden="true" />
              Our approach
            </p>

            <h2 className="text-3xl leading-tight font-bold text-ink sm:text-4xl">
              Two seas that meet — and do not overflow
            </h2>

            <p className="mt-5 text-base leading-relaxed text-ink/70">
              Our name is taken from the Qur&apos;anic image of the two seas that
              meet while each keeps its character. That is our educational
              philosophy, and our motto states it plainly: knowledge and prayer,
              held together, neither displacing the other.
            </p>

            <ul className="mt-8 flex flex-col gap-4">
              {points.map((point) => (
                <li key={point.title} className="flex gap-3.5">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-soft text-primary-700 dark:text-primary-300">
                    <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span className="text-sm leading-relaxed text-ink/70">
                    <strong className="font-semibold text-ink">
                      {point.title}
                    </strong>{" "}
                    {point.body}
                  </span>
                </li>
              ))}
            </ul>

            <Button href="/about" className="mt-9">
              More about the Foundation
            </Button>
          </Reveal>

          <Reveal
            direction={reverse ? "right" : "left"}
            className={cn(reverse && "lg:order-1")}
          >
            {/* Gentle counter-scroll drift gives the quote panel some depth. */}
            <Parallax distance={26}>
            <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl bg-deep shadow-lift ring-1 ring-cream-500/20">
              <div
                className="bg-geometric absolute inset-0 opacity-[0.16]"
                aria-hidden="true"
              />

              <blockquote className="relative px-8 text-center sm:px-12">
                <p
                  lang="ar"
                  className="font-arabic-display text-xl leading-loose text-cream-100 sm:text-2xl"
                >
                  مَرَجَ ٱلْبَحْرَيْنِ يَلْتَقِيَانِ ۝ بَيْنَهُمَا بَرْزَخٌ لَّا يَبْغِيَانِ
                </p>
                <footer className="mt-6 text-sm tracking-wide text-cream-400">
                  <cite className="not-italic">Sūrah ar-Raḥmān 55:19–20</cite>
                </footer>
              </blockquote>
            </div>
            </Parallax>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
