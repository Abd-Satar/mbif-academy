import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { ContactForm } from "@/components/forms/ContactForm";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { contactFaqs, siteConfig, socialLinks } from "@/lib/data";
import type { IconName } from "@/lib/types";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with MBIF Online Academy — admissions enquiries, support for existing students, safeguarding, and office hours across time zones.",
};

interface ContactRow {
  icon: IconName;
  label: string;
  value: string;
  href?: string;
  tone: "primary" | "secondary";
}

const contactRows: ContactRow[] = [
  {
    icon: "mail",
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    tone: "primary",
  },
  {
    icon: "phone",
    label: "Telephone / WhatsApp",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/\s/g, "")}`,
    tone: "primary",
  },
  {
    icon: "clock",
    label: "Office hours",
    value: `${siteConfig.officeHours} · Saturday 10:00 – 14:00 GMT · closed Friday`,
    tone: "secondary",
  },
  {
    icon: "globe",
    label: "Where we teach",
    value:
      "Entirely online. Every class is taught live over video — there is no campus to visit.",
    tone: "secondary",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact us"
        description="Questions about a programme, a timetable or an existing enrolment — the office replies within two working days, usually sooner."
        breadcrumb="Contact"
      />

      <section className="bg-surface py-16 sm:py-24 lg:py-28">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <Reveal direction="right">
              <ContactForm />
            </Reveal>

            <Reveal direction="left">
              <p className="mb-4 flex items-center gap-3 text-xs font-bold tracking-[0.18em] text-eyebrow uppercase">
                <span className="h-px w-7 bg-current" aria-hidden="true" />
                Direct lines
              </p>
              <h2 className="text-3xl leading-tight font-bold text-ink">
                How to reach us
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink/70">
                One inbox and one number reach the whole Foundation —
                admissions, existing students, safeguarding and teaching
                enquiries all arrive in the same place.
              </p>

              <ul className="mt-8 flex flex-col gap-4">
                {contactRows.map((row) => (
                  <li key={row.label} className="flex gap-4">
                    <span
                      className={
                        "grid h-11 w-11 shrink-0 place-items-center rounded-xl " +
                        (row.tone === "secondary"
                          ? "bg-secondary-50 text-secondary-600 dark:bg-secondary-950/60 dark:text-secondary-300"
                          : "bg-primary-50 text-primary-700")
                      }
                    >
                      <Icon name={row.icon} className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold text-ink">
                        {row.label}
                      </span>
                      {row.href ? (
                        <a
                          href={row.href}
                          className="text-sm break-words text-ink/70 transition-colors hover:text-secondary-600"
                        >
                          {row.value}
                        </a>
                      ) : (
                        <span className="block text-sm text-ink/70">
                          {row.value}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-line pt-7">
                <h3 className="text-xs font-bold tracking-[0.15em] text-ink/60 uppercase">
                  Find us online
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {socialLinks.map((s) => (
                    <li key={s.platform}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-baseline gap-2 text-sm text-ink/70 transition-colors hover:text-secondary-600 dark:hover:text-secondary-300"
                      >
                        <span className="font-semibold text-ink">
                          {s.platform}
                        </span>
                        <span className="break-all">{s.handle}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 rounded-3xl border border-line bg-card p-7 shadow-soft">
                <h3 className="font-display text-lg font-bold text-ink">
                  Teaching with us
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/70">
                  We are always glad to hear from qualified Qur&apos;an, Arabic
                  and subject teachers. Send a CV and a short note on your ijāzah
                  or teaching qualification to{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-semibold text-secondary-600 hover:underline dark:text-secondary-300"
                  >
                    {siteConfig.email}
                  </a>
                  .
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <Faq
        items={contactFaqs}
        eyebrow="Quick answers"
        title="You may not need to write at all"
        background="raised"
      />

      <CtaBand
        eyebrow="Ready when you are"
        title="Begin your application today"
        description="A free assessment call, an honest recommendation, and no commitment until you are certain."
        primaryLabel="Apply now"
        primaryHref="/admissions#apply"
        secondaryLabel="See all courses"
        secondaryHref="/courses"
      />
    </>
  );
}
