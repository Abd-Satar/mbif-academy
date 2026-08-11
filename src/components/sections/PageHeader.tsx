import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";

interface PageHeaderProps {
  title: string;
  description: string;
  breadcrumb: string;
}

export function PageHeader({ title, description, breadcrumb }: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden bg-deep pt-28 pb-12 text-center sm:pt-32 sm:pb-16 lg:pt-40 lg:pb-20">
      <div
        className="bg-geometric pointer-events-none absolute inset-0 -z-10 opacity-[0.1]"
        aria-hidden="true"
      />

      <Container>
        <Reveal className="mx-auto max-w-3xl">
          <h1 className="text-4xl leading-tight font-bold text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-cream-100/75 sm:text-lg">
            {description}
          </p>

          <nav aria-label="Breadcrumb" className="mt-8">
            <ol className="flex justify-center gap-2 text-sm text-cream-100/55">
              <li>
                <Link href="/" className="transition-colors hover:text-cream-400">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="opacity-50">
                /
              </li>
              <li aria-current="page" className="text-cream-300">
                {breadcrumb}
              </li>
            </ol>
          </nav>
        </Reveal>
      </Container>
    </section>
  );
}
