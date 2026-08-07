import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";
import { NewsletterForm } from "./NewsletterForm";
import { siteConfig } from "@/lib/data";

const academyLinks = [
  { href: "/about", label: "About us" },
  { href: "/courses", label: "All courses" },
  { href: "/admissions", label: "Admissions" },
  { href: "/contact", label: "Contact" },
];

const programmeLinks = [
  { href: "/courses", label: "Qur'an" },
  { href: "/courses", label: "Syntax (Naḥw)" },
  { href: "/courses", label: "Morphology (Ṣarf)" },
  { href: "/courses", label: "Rhetoric (Balāghah)" },
  { href: "/courses", label: "Prosody (ʿArūḍ)" },
];

const socials = [
  {
    label: "Facebook",
    href: "#",
    path: "M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z",
  },
  {
    label: "Instagram",
    href: "#",
    path: "M12 2c2.7 0 3.1 0 4.1.1 1.1 0 1.8.2 2.4.4.7.3 1.2.6 1.7 1.1s.9 1 1.1 1.7c.2.6.4 1.3.4 2.4.1 1 .1 1.4.1 4.1s0 3.1-.1 4.1c0 1.1-.2 1.8-.4 2.4-.3.7-.6 1.2-1.1 1.7s-1 .9-1.7 1.1c-.6.2-1.3.4-2.4.4-1 .1-1.4.1-4.1.1s-3.1 0-4.1-.1c-1.1 0-1.8-.2-2.4-.4-.7-.3-1.2-.6-1.7-1.1s-.9-1-1.1-1.7c-.2-.6-.4-1.3-.4-2.4C2 15.1 2 14.7 2 12s0-3.1.1-4.1c0-1.1.2-1.8.4-2.4.3-.7.6-1.2 1.1-1.7s1-.9 1.7-1.1c.6-.2 1.3-.4 2.4-.4C8.9 2 9.3 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.5 7.5a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4z",
  },
  {
    label: "YouTube",
    href: "#",
    path: "M23 12s0-3.5-.4-5.1a2.6 2.6 0 0 0-1.8-1.8C19.1 4.7 12 4.7 12 4.7s-7.1 0-8.8.4a2.6 2.6 0 0 0-1.8 1.8C1 8.5 1 12 1 12s0 3.5.4 5.1a2.6 2.6 0 0 0 1.8 1.8c1.7.4 8.8.4 8.8.4s7.1 0 8.8-.4a2.6 2.6 0 0 0 1.8-1.8C23 15.5 23 12 23 12zM9.8 15.3V8.7l5.7 3.3z",
  },
  {
    label: "WhatsApp",
    href: "#",
    path: "M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.4-.7-1.7-.8s-.4-.1-.5.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.6-1.2a.4.4 0 0 0 0-.4c0-.1-.5-1.3-.7-1.8s-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.5 11 11 0 0 0 4.3 3.8c1.6.6 2.2.7 3 .6a2.5 2.5 0 0 0 1.7-1.2 2 2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3z",
  },
];

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-deep text-cream-100/70">
      <div
        className="bg-geometric pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
        aria-hidden="true"
      />

      <Container className="pt-20 pb-0">
        <div className="grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr] lg:gap-8">
          <div>
            <Logo tone="light" />
            <p className="mt-3 font-display text-lg font-bold text-cream-400">
              {siteConfig.motto}
            </p>

            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              An online academy teaching the Qur&apos;an and the classical Arabic
              disciplines — syntax, morphology, rhetoric and prosody — to
              students in 35 countries.
            </p>

            <div className="mt-7 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={`${siteConfig.shortName} on ${s.label}`}
                  className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-cream-100/80 transition-all duration-300 hover:-translate-y-0.5 hover:bg-cream-400 hover:text-primary-950"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 font-sans text-xs font-bold tracking-[0.15em] text-cream-400 uppercase">
              Academy
            </h3>
            <ul className="flex flex-col gap-3 text-sm">
              {academyLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="transition-colors hover:text-cream-400">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 font-sans text-xs font-bold tracking-[0.15em] text-cream-400 uppercase">
              Programmes
            </h3>
            <ul className="flex flex-col gap-3 text-sm">
              {programmeLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="transition-colors hover:text-cream-400">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 font-sans text-xs font-bold tracking-[0.15em] text-cream-400 uppercase">
              Stay informed
            </h3>
            <p className="mb-4 text-sm leading-relaxed">
              Term news, new courses and open lessons — one short email a month.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Founded by{" "}
            {siteConfig.founder} ({siteConfig.founderEpithet}). All rights
            reserved.
          </p>
          <ul className="flex flex-wrap gap-6">
            <li>
              <Link href="#" className="transition-colors hover:text-cream-400">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="#" className="transition-colors hover:text-cream-400">
                Safeguarding
              </Link>
            </li>
            <li>
              <Link href="#" className="transition-colors hover:text-cream-400">
                Terms of study
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
