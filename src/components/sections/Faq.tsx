"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Faq as FaqItem } from "@/lib/types";

interface FaqProps {
  items: FaqItem[];
  eyebrow?: string;
  title?: string;
  description?: string;
  background?: "raised" | "surface";
}

export function Faq({
  items,
  eyebrow = "Questions",
  title = "Frequently asked",
  description,
  background = "surface",
}: FaqProps) {
  // One panel open at a time keeps a long list scannable.
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      className={
        background === "raised"
          ? "bg-raised py-16 sm:py-24 lg:py-28"
          : "bg-surface py-16 sm:py-24 lg:py-28"
      }
    >
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          className="mb-9 sm:mb-12"
        />

        <div className="mx-auto flex max-w-3xl flex-col gap-3">
          {items.map((item, i) => {
            const isOpen = openIndex === i;
            const panelId = `faq-panel-${i}`;
            const buttonId = `faq-button-${i}`;

            return (
              <div
                key={item.question}
                className={
                  "overflow-hidden rounded-2xl border bg-card transition-colors duration-300 " +
                  (isOpen ? "border-line-strong shadow-soft" : "border-line")
                }
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-sans text-base font-semibold text-ink transition-colors hover:text-secondary-600 dark:hover:text-secondary-300"
                  >
                    {item.question}

                    <span
                      className="relative grid h-6 w-6 shrink-0 place-items-center text-secondary-600 dark:text-secondary-300"
                      aria-hidden="true"
                    >
                      <span className="absolute h-0.5 w-3.5 rounded bg-current" />
                      <motion.span
                        className="absolute h-0.5 w-3.5 rounded bg-current"
                        animate={{ rotate: isOpen ? 0 : 90 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-ink/70">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
