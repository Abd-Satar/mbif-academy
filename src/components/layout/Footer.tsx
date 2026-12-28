import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";
import { NewsletterForm } from "./NewsletterForm";
import { SocialIcon } from "@/components/ui/SocialIcon";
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
                  <SocialIcon platform={s.platform} />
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

        <div className="flex flex-col gap-4 border-t border-white/10 pt-7 pb-36 text-sm sm:flex-row sm:items-center sm:justify-between sm:pb-7">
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
