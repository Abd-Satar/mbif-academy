import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { legalLastUpdated } from "@/lib/data";

interface LegalPageProps {
  title: string;
  description: string;
  breadcrumb: string;
  children: React.ReactNode;
}

/**
 * Shared shell for the privacy, safeguarding and terms pages.
 *
 * Typography is applied here with descendant selectors rather than per-element
 * classes, so the page bodies stay readable as plain prose and all three
 * documents are styled identically.
 */
export function LegalPage({
  title,
  description,
  breadcrumb,
  children,
}: LegalPageProps) {
  return (
    <>
      <PageHeader
        title={title}
        description={description}
        breadcrumb={breadcrumb}
      />

      <section className="bg-surface py-16 sm:py-24 lg:py-28">
        <Container size="narrow" className="max-w-3xl">
          <Reveal>
            {/* Delete this block once the document has been reviewed and the
                bracketed placeholders inside the page have been filled in. */}
            <aside
              role="note"
              className="mb-10 rounded-2xl border border-secondary-200 bg-secondary-50 p-5 text-sm leading-relaxed text-secondary-900 dark:border-secondary-800 dark:bg-secondary-950/60 dark:text-secondary-100"
            >
              <p className="font-bold">Draft — not yet in force</p>
              <p className="mt-1.5">
                This document is a working draft. Anything in square brackets
                still needs to be confirmed by the Foundation, and the whole
                text should be checked by someone qualified before it is relied
                on. Remove this notice once that is done.
              </p>
            </aside>

            <p className="text-sm text-ink/60">
              Last updated: {legalLastUpdated}
            </p>

            <div
              className={[
                "mt-8 text-base leading-relaxed text-ink/75",
                "[&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink",
                "[&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-ink",
                "[&_p]:mt-4",
                "[&_ul]:mt-4 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2.5 [&_ul]:pl-5",
                "[&_li]:list-disc [&_li]:marker:text-secondary-600 dark:[&_li]:marker:text-secondary-300",
                "[&_a]:font-semibold [&_a]:text-secondary-600 [&_a]:underline dark:[&_a]:text-secondary-300",
                "[&_strong]:font-semibold [&_strong]:text-ink",
                // Bracketed placeholders are tinted so they cannot be missed.
                "[&_mark]:rounded [&_mark]:bg-cream-200 [&_mark]:px-1.5 [&_mark]:py-0.5 [&_mark]:font-semibold [&_mark]:text-primary-950 dark:[&_mark]:bg-cream-400/30 dark:[&_mark]:text-cream-100",
              ].join(" ")}
            >
              {children}
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
