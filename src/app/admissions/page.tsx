import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { Steps } from "@/components/sections/Steps";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { ApplicationForm } from "@/components/forms/ApplicationForm";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { admissionsFaqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Apply to MBIF Online Academy. How admission works, what we ask of applicants, and the online application form. Every class is taught live online.",
};

const requirements = [
  {
    title: "No prior knowledge",
    body: "Every pathway has a true beginner level starting from the Arabic alphabet.",
  },
  {
    title: "A workable device",
    body: "A laptop, tablet or phone with a working camera and microphone, plus headphones.",
  },
  {
    title: "Reliable internet",
    body: "Roughly 5 Mbps is enough for a stable video lesson.",
  },
  {
    title: "Consistent attendance",
    body: "Students who miss more than a third of a term are asked to restart it.",
  },
  {
    title: "Parental consent",
    body: "Applicants under 16 must be enrolled by a parent or guardian.",
  },
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHeader
        title="Admissions"
        description="Applications are open. Every student begins with a free assessment call, so we can place them at the right point before anything is confirmed."
        breadcrumb="Admissions"
      />

      <Steps
        eyebrow="The process"
        title="Four steps to your first lesson"
        description="Most applicants are assessed, placed and in class within seven days."
      />

      {/* What we ask of applicants */}
      <section className="bg-surface py-16 sm:py-24 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Before you apply"
            title="What we ask of applicants"
            description="Our entry requirements are deliberately light. What matters is commitment to attendance, not prior attainment — and a connection good enough to hold a live lesson."
            className="mb-10 sm:mb-14"
          />

          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {requirements.map((r) => (
              <StaggerItem key={r.title} className="h-full">
                <article className="flex h-full flex-col rounded-3xl border border-line bg-card p-6 shadow-soft sm:p-7">
                  <div className="flex items-center gap-4 sm:block">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-primary-700 sm:mb-5 dark:text-primary-300">
                      <Icon name="check" className="h-5 w-5" strokeWidth={2.5} />
                    </span>
                    <h3 className="font-display text-lg font-bold text-ink">
                      {r.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:mt-2.5">
                    {r.body}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Application form */}
      <section id="apply" className="bg-raised py-16 sm:py-24 lg:py-28">
        <Container size="narrow" className="max-w-4xl">
          <SectionHeading
            eyebrow="Application"
            title="Apply for a place"
            description="It takes about three minutes. We reply within two working days to arrange your free assessment call."
            className="mb-9 sm:mb-12"
          />

          <Reveal>
            <ApplicationForm />
          </Reveal>
        </Container>
      </section>

      <Faq
        items={admissionsFaqs}
        eyebrow="Admissions questions"
        title="Common questions"
      />

      <CtaBand
        eyebrow="Still deciding?"
        title="Speak to the admissions team"
        description="We are happy to talk through levels and timetables before you commit to anything."
        primaryLabel="Contact admissions"
        primaryHref="/contact"
        secondaryLabel="Browse courses again"
        secondaryHref="/courses"
      />
    </>
  );
}
