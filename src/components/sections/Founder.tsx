import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { Icon } from "@/components/ui/Icon";
import { founderPhoto, siteConfig } from "@/lib/data";
import { cn } from "@/lib/utils";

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
          ? "bg-raised py-16 sm:py-24 lg:py-28"
          : "bg-surface py-16 sm:py-24 lg:py-28"
      }
    >
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description="The Foundation was established by its founder and is run under his direction."
          className="mb-10 sm:mb-14"
        />

        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal direction="right">
            <Parallax distance={22}>
              {/* With a photograph the frame takes the image's own proportions
                  so none of it is cropped; the placeholder keeps the square it
                  was designed for. */}
              <div
                className={cn(
                  "relative overflow-hidden rounded-3xl bg-deep shadow-lift ring-1 ring-cream-500/20",
                  founderPhoto.src
                    ? "mx-auto w-fit"
                    : "grid aspect-square place-items-center p-8 text-center",
                )}
              >
                {founderPhoto.src ? (
                  <Image
                    src={founderPhoto.src}
                    alt={`${siteConfig.founder} (${siteConfig.founderEpithet}), founder of ${siteConfig.name}`}
                    width={founderPhoto.width}
                    height={founderPhoto.height}
                    // The frame is roughly a third of the width on desktop
                    // and full width once the grid stacks.
                    sizes="(min-width: 1024px) 34vw, 100vw"
                    // Capped so a tall portrait cannot dominate the section;
                    // width follows to keep the full image in view.
                    className="h-auto max-h-[34rem] w-auto object-contain"
                  />
                ) : (
                  <>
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
                  </>
                )}
              </div>

              {/* Caption sits under the photograph rather than over it: a flat
                  scrim would cut a hard band across the image, and gradients
                  are not used anywhere on this site. */}
              {founderPhoto.src && (
                <p
                  lang="ar"
                  className="font-arabic-display mt-4 text-center text-xl text-accent"
                >
                  ضمير الذات
                </p>
              )}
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
