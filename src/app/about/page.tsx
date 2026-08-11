import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { Features } from "@/components/sections/Features";
import { Founder } from "@/components/sections/Founder";
import { Stats } from "@/components/sections/Stats";
import { CtaBand } from "@/components/sections/CtaBand";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { values } from "@/lib/data";
import type { Feature } from "@/lib/types";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story, mission, motto and founder of Maj'mahul Bahrain International Foundation — an online academy teaching the Qur'an and the classical Arabic disciplines.",
};

const governance: Feature[] = [
  {
    title: "Published curriculum",
    description:
      "Every programme's syllabus, assessment criteria and reading list are available to families before they enrol.",
    icon: "book",
  },
  {
    title: "Safeguarding policy",
    description:
      "All staff are background-checked and trained annually. Our policy and reporting route are published and reviewed each year.",
    icon: "shield",
  },
  {
    title: "Annual report",
    description:
      "Enrolment, outcomes and how the Foundation is funded are published once a year for families and donors.",
    icon: "chart",
  },
];

const methodPoints = [
  {
    title: "Live, always.",
    body: "No course is a video playlist. Every session is taught in real time, with recitation and correction in both directions.",
  },
  {
    title: "Smaller than a classroom.",
    body: "Eight students maximum in group classes, four in children's classes, and one-to-one for memorisation.",
  },
  {
    title: "Assessed, not assumed.",
    body: "Termly assessments and a monthly written report for every student, whatever their age.",
  },
  {
    title: "Recorded for revision.",
    body: "Group sessions are recorded so students can return to a difficult explanation during the week.",
  },
  {
    title: "Safeguarded.",
    body: "Background-checked staff, a published policy and parent access to every children's session.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About the Foundation"
        description="A small online academy with a clear purpose: to teach the Qur'an and the disciplines that open it seriously, to teach them well, and to make them reachable from anywhere."
        breadcrumb="About"
      />

      {/* Story */}
      <section className="bg-surface py-16 sm:py-24 lg:py-28">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
            <Reveal direction="right">
              <p className="mb-4 flex items-center gap-3 text-xs font-bold tracking-[0.18em] text-eyebrow uppercase">
                <span className="h-px w-7 bg-current" aria-hidden="true" />
                Our story
              </p>
              <h2 className="text-3xl leading-tight font-bold text-ink sm:text-4xl">
                Founded to close a gap
              </h2>

              <div className="mt-5 flex flex-col gap-4 text-base leading-relaxed text-ink/70">
                <p>
                  Maj&apos;mahul Bahrain International Foundation began in 2016
                  with a single teacher, four students and a weekly video call.
                  The families who approached us all described the same problem:
                  they wanted their children to learn the Qur&apos;an properly,
                  from someone qualified, without giving up school — and there
                  was nothing local that could do it.
                </p>
                <p>
                  What started as an evening class has grown into an academy
                  serving over a hundred students across eight countries. The method has not changed. Small classes, named
                  teachers, published syllabi, and honest reporting on how each
                  student is actually doing.
                </p>
                <p>
                  We remain deliberately small per class. Growth has meant more
                  teachers, not fuller classrooms.
                </p>
              </div>
            </Reveal>

            <Reveal direction="left">
              <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl bg-secondary-900 shadow-lift ring-1 ring-cream-500/20">
                <div
                  className="bg-geometric absolute inset-0 opacity-[0.16]"
                  aria-hidden="true"
                />
                <blockquote className="relative px-8 text-center sm:px-12">
                  <p
                    lang="ar"
                    className="font-arabic-display text-2xl leading-loose text-cream-100"
                  >
                    مَرَجَ ٱلْبَحْرَيْنِ يَلْتَقِيَانِ
                  </p>
                  <footer className="mt-6 text-sm text-cream-400">
                    <cite className="not-italic">
                      &ldquo;He has set the two seas free, meeting together&rdquo; — 55:19
                    </cite>
                  </footer>
                </blockquote>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Mission & vision */}
      <section className="bg-raised py-16 sm:py-24 lg:py-28">
        <Container>
          <SectionHeading eyebrow="Purpose" title="Mission & vision" className="mb-10 sm:mb-14" />

          <Stagger className="grid gap-6 md:grid-cols-2">
            <StaggerItem className="h-full">
              <article className="h-full rounded-3xl border border-line bg-card p-8 shadow-soft">
                <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-primary-50 text-primary-700">
                  <Icon name="target" className="h-5 w-5" />
                </span>
                <h3 className="font-display text-xl font-bold text-ink">
                  Our mission
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">
                  To make rigorous, authentically transmitted Islamic education
                  available to any student with an internet connection — taught
                  by qualified teachers, structured into clear pathways, and
                  delivered with the same seriousness as any formal school.
                </p>
              </article>
            </StaggerItem>

            <StaggerItem className="h-full">
              <article className="h-full rounded-3xl border border-line bg-card p-8 shadow-soft">
                <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-secondary-50 text-secondary-600 dark:bg-secondary-950/60 dark:text-secondary-300">
                  <Icon name="eye" className="h-5 w-5" />
                </span>
                <h3 className="font-display text-xl font-bold text-ink">
                  Our vision
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">
                  A generation confident in both worlds — able to recite and
                  understand the Qur&apos;an in its own language, and equally at
                  home in the classroom, the university and the workplace. Two
                  seas that meet, and neither one overwhelms the other.
                </p>
              </article>
            </StaggerItem>
          </Stagger>
        </Container>
      </section>

      <Features
        eyebrow="What we hold to"
        title="Six values that shape every class"
        items={values}
      />

      <Stats />

      {/* Method */}
      <section className="bg-raised py-16 sm:py-24 lg:py-28">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
            <Reveal direction="left" className="lg:order-2">
              <p className="mb-4 flex items-center gap-3 text-xs font-bold tracking-[0.18em] text-eyebrow uppercase">
                <span className="h-px w-7 bg-current" aria-hidden="true" />
                Our method
              </p>
              <h2 className="text-3xl leading-tight font-bold text-ink sm:text-4xl">
                Why online works — when it is done properly
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink/70">
                Distance learning has a reputation for being a weaker
                substitute. That is true of pre-recorded video libraries. It is
                not true of a live class of six students with a teacher who
                knows each of them by name.
              </p>

              <ul className="mt-8 flex flex-col gap-4">
                {methodPoints.map((point) => (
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
            </Reveal>

            <Reveal direction="right" className="lg:order-1">
              <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl bg-deep shadow-lift ring-1 ring-cream-500/20">
                <div
                  className="bg-geometric absolute inset-0 opacity-[0.16]"
                  aria-hidden="true"
                />
                <blockquote className="relative px-8 text-center sm:px-12">
                  <p className="font-display text-xl leading-relaxed text-cream-100 sm:text-2xl">
                    &ldquo;Small classes. Named teachers. Published syllabi.
                    Honest reports.&rdquo;
                  </p>
                  <footer className="mt-6 text-sm text-cream-400">
                    <cite className="not-italic">The whole method, in four lines</cite>
                  </footer>
                </blockquote>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <Founder eyebrow="Leadership" title="Who runs the Foundation" />

      <Features
        eyebrow="Governance"
        title="How we hold ourselves accountable"
        items={governance}
        background="raised"
      />

      <CtaBand
        eyebrow="Join us"
        title="Come and see a class for yourself"
        description="Prospective families are welcome to sit in on a sample session before committing to anything."
        primaryLabel="Start your application"
        primaryHref="/admissions"
        secondaryLabel="Sit in on a class"
        secondaryHref="/contact"
      />
    </>
  );
}
