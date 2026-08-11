import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

interface CtaBandProps {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export function CtaBand({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: CtaBandProps) {
  return (
    <section className="relative isolate overflow-hidden bg-deep py-16 text-center sm:py-24 lg:py-28">
      <div
        className="bg-geometric pointer-events-none absolute inset-0 -z-10 opacity-[0.1]"
        aria-hidden="true"
      />

      <Container>
        <Reveal className="mx-auto max-w-2xl">
          <p className="mb-4 flex items-center justify-center gap-3 text-xs font-bold tracking-[0.18em] text-cream-400 uppercase">
            <span className="h-px w-7 bg-current" aria-hidden="true" />
            {eyebrow}
            <span className="h-px w-7 bg-current" aria-hidden="true" />
          </p>

          <h2 className="text-3xl leading-tight font-bold text-white sm:text-4xl lg:text-[2.75rem]">
            {title}
          </h2>

          <p className="mt-5 text-base leading-relaxed text-cream-100/75 sm:text-lg">
            {description}
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button href={primaryHref} variant="cream" size="lg">
              {primaryLabel}
            </Button>
            <Button href={secondaryHref} variant="ghost-light" size="lg">
              {secondaryLabel}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
