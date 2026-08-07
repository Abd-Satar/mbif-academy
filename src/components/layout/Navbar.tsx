"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 12);
  });

  // The home page opens with the light cream hero; every other route opens with
  // the dark PageHeader band. The bar only wears its light tone while it is
  // still transparent over one of those dark bands — scrolling, or opening the
  // drawer, gives it a surface of its own.
  const opensOnDarkBand = pathname !== "/";
  const onDark = !scrolled && !open && opensOnDarkBand;

  // Navigation closes the drawer via each link's onClick rather than an effect
  // on `pathname` — that would setState during render-sync and cascade renders.

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Escape closes the drawer.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        // Compacts and gains a surface once the page has scrolled past the top.
        scrolled || open
          ? "border-b border-line bg-surface/85 shadow-soft backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container>
        <nav
          className={cn(
            "flex items-center justify-between gap-4 transition-[min-height] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
            scrolled ? "min-h-[4.25rem]" : "min-h-[4.75rem]",
          )}
          aria-label="Primary"
        >
          {/* Every page opens with a dark band, so before the page scrolls the
              bar renders in its light tone; once a surface appears behind it,
              it switches to the theme's own ink. */}
          <Logo tone={onDark ? "light" : "dark"} />

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      onDark
                        ? active
                          ? "text-white"
                          : "text-cream-100/75 hover:text-white"
                        : active
                          ? "text-ink"
                          : "text-ink/70 hover:text-ink",
                    )}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className={cn(
                          "absolute inset-0 -z-10 rounded-full",
                          onDark ? "bg-white/15" : "bg-brand-soft",
                        )}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <ThemeToggle tone={onDark ? "light" : "auto"} />

            {/* Wrapped rather than given `hidden` directly: Button's own
                `inline-flex` is a display utility too and would win over it. */}
            <span className="hidden sm:block">
              <Button href="/admissions" variant="secondary">
                Enrol now
              </Button>
            </span>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              className={cn(
                "grid h-11 w-11 place-items-center rounded-xl border transition-colors lg:hidden",
                onDark
                  ? "border-white/25 bg-white/10 text-cream-50 hover:border-white/50"
                  : "border-line bg-card text-ink hover:border-line-strong",
              )}
            >
              <span className="relative block h-4 w-5" aria-hidden="true">
                <motion.span
                  className="absolute left-0 block h-0.5 w-full rounded bg-current"
                  animate={open ? { top: "50%", rotate: 45, y: "-50%" } : { top: 2, rotate: 0, y: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.span
                  className="absolute top-1/2 left-0 block h-0.5 w-full -translate-y-1/2 rounded bg-current"
                  animate={{ opacity: open ? 0 : 1 }}
                  transition={{ duration: 0.2 }}
                />
                <motion.span
                  className="absolute left-0 block h-0.5 w-full rounded bg-current"
                  animate={open ? { bottom: "50%", rotate: -45, y: "50%" } : { bottom: 2, rotate: 0, y: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </span>
            </button>
          </div>
        </nav>
      </Container>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 top-[4.75rem] -z-10 bg-deep/50 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />

            <motion.div
              id="mobile-menu"
              className="absolute inset-x-0 top-full border-b border-line bg-surface shadow-lift lg:hidden"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <Container className="py-5">
                <ul className="flex flex-col gap-1">
                  {navLinks.map((link, i) => {
                    const active =
                      link.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(link.href);

                    return (
                      <motion.li
                        key={link.href}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.04 * i, duration: 0.3 }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "block rounded-xl px-4 py-3 text-base font-medium transition-colors",
                            active
                              ? "bg-brand-soft text-ink"
                              : "text-ink/75 hover:bg-brand-soft",
                          )}
                        >
                          {link.label}
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>

                <Link
                  href="/admissions"
                  onClick={() => setOpen(false)}
                  className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-secondary-600 px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-secondary-700 sm:hidden"
                >
                  Enrol now
                </Link>
              </Container>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
