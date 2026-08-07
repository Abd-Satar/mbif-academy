import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { Icon } from "@/components/ui/Icon";
import { siteConfig } from "@/lib/data";

interface FounderProps {
  eyebrow?: string;
  title?: string;
  background?: "raised" | "surface";
}

export function Founder({
  eyebrow = "Leadership",
  title = "Who runs the Foundation",
  background = "surface",
}: FounderProps) {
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
          description="The Foundation was established by its founder and is run under his direction."
          className="mb-14"
        />

        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal direction="right">
            <Parallax distance={22}>
              <div className="relative grid aspect-square place-items-center overflow-hidden rounded-3xl bg-deep p-8 text-center shadow-lift ring-1 ring-cream-500/20">
                <div
                  className="bg-geometric absolute inset-0 opacity-[0.16]"
                  aria-hidden="true"
                />
                <div className="relative">
                  <Icon
                    name="graduation"
                    className="mx-auto mb-5 h-12 w-12 text-cream-400"
                    strokeWidth={1.2}
                  />
                  <p className="font-display text-lg font-bold text-cream-50">
                    Founder
                  </p>
                  <p
                    lang="ar"
                    className="font-arabic-display mt-3 text-xl text-cream-400"
                  >
                    ضمير الذات
                  </p>
                </div>
              </div>
            </Parallax>
          </Reveal>

          <Reveal direction="left">
            <h3 className="font-display text-2xl leading-tight font-bold text-ink sm:text-3xl">
              {siteConfig.founder}
            </h3>
            <p className="mt-2 text-base font-semibold text-eyebrow">
              ({siteConfig.founderEpithet})
            </p>

            <p className="mt-6 text-base leading-relaxed text-ink/70">
              The Foundation teaches under the direction of its founder, who set
              its curriculum and its order of study: the Qur&apos;an first, then
              the disciplines that open it — syntax, morphology, rhetoric and
              prosody.
            </p>

            <blockquote className="mt-8 border-l-2 border-line-strong pl-5">
              <p className="font-display text-xl font-bold text-ink italic">
                &ldquo;{siteConfig.motto}&rdquo;
              </p>
              <footer className="mt-2 text-sm text-ink/65">
                The motto of the Foundation
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
