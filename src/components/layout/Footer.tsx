import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";
import { NewsletterForm } from "./NewsletterForm";
import { siteConfig, socialLinks } from "@/lib/data";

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

/** Glyph per platform, keyed to `socialLinks` in the data layer. */
const socialIcons: Record<string, string> = {
  Facebook:
    "M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z",
  WhatsApp:
    "M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.4-.7-1.7-.8s-.4-.1-.5.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.6-1.2a.4.4 0 0 0 0-.4c0-.1-.5-1.3-.7-1.8s-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.5 11 11 0 0 0 4.3 3.8c1.6.6 2.2.7 3 .6a2.5 2.5 0 0 0 1.7-1.2 2 2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3z",
  TikTok:
    "M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1 0-5.18c.27 0 .53.04.77.12v-3.2a5.9 5.9 0 0 0-.77-.05A5.72 5.72 0 0 0 4.14 15.3 5.72 5.72 0 0 0 9.86 21a5.72 5.72 0 0 0 5.72-5.7V9.01a7.35 7.35 0 0 0 4.28 1.38V7.3a4.29 4.29 0 0 1-3.26-1.48z",
};

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-deep text-cream-100/70">
      <div
        className="bg-geometric pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
        aria-hidden="true"
      />

      <Container className="pt-14 pb-0 sm:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pb-12 sm:gap-x-8 sm:gap-y-12 sm:pb-14 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr] lg:gap-8">
          <div className="col-span-full md:col-span-1">
            <Logo tone="light" />
            <p className="mt-3 font-display text-lg font-bold text-cream-400">
              {siteConfig.motto}
            </p>

            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              An online academy teaching the Qur&apos;an and the classical Arabic
              disciplines — syntax, morphology, rhetoric and prosody — to
              students in 8 countries.
            </p>

            <div className="mt-7 flex gap-2.5">
              {socialLinks.map((s) => (
                <a
                  key={s.platform}
                  href={s.href}
                  target="_blank"
                  // noreferrer alongside noopener: these leave the site, and
                  // older browsers only honour the latter.
                  rel="noopener noreferrer"
                  aria-label={`${siteConfig.shortName} on ${s.platform} — ${s.handle}`}
                  title={`${s.platform}: ${s.handle}`}
                  className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-cream-100/80 transition-all duration-300 hover:-translate-y-0.5 hover:bg-cream-400 hover:text-primary-950"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path d={socialIcons[s.platform]} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="min-w-0">
            <h3 className="mb-4 font-sans text-xs font-bold tracking-[0.15em] text-cream-400 uppercase sm:mb-5">
              Academy
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm sm:gap-3">
              {academyLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="transition-colors hover:text-cream-400">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className="mb-4 font-sans text-xs font-bold tracking-[0.15em] text-cream-400 uppercase sm:mb-5">
              Programmes
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm sm:gap-3">
              {programmeLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="transition-colors hover:text-cream-400">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-full min-w-0 md:col-span-1">
            <h3 className="mb-4 font-sans text-xs font-bold tracking-[0.15em] text-cream-400 uppercase sm:mb-5">
              Stay informed
            </h3>
            <p className="mb-4 text-sm leading-relaxed">
              Term news, new courses and open lessons — one short email a month.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-7 pb-24 text-sm sm:flex-row sm:items-center sm:justify-between sm:pb-7">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Founded by{" "}
            {siteConfig.founder} ({siteConfig.founderEpithet}). All rights
            reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/privacy" className="transition-colors hover:text-cream-400">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/safeguarding" className="transition-colors hover:text-cream-400">
                Safeguarding
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition-colors hover:text-cream-400">
                Terms of study
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
