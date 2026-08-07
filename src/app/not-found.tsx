import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative isolate grid min-h-[70vh] place-items-center overflow-hidden bg-deep py-32 text-center">
      <div
        className="bg-geometric pointer-events-none absolute inset-0 -z-10 opacity-[0.1]"
        aria-hidden="true"
      />

      <Container>
        <p className="font-display text-6xl font-bold text-cream-400 sm:text-7xl">
          404
        </p>
        <h1 className="mt-5 text-3xl font-bold text-white sm:text-4xl">
          We couldn&apos;t find that page
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base text-cream-100/70">
          The link may be out of date. Try the course catalogue, or get in touch
          and we will point you in the right direction.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="cream" size="lg">
            Back to home
          </Button>
          <Button href="/courses" variant="ghost-light" size="lg">
            Browse courses
          </Button>
        </div>
      </Container>
    </section>
  );
}
