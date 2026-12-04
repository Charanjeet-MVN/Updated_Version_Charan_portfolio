"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQ_HEADER, TECHNICAL_FAQ_ITEMS } from "@/data/faq";
import { EASE_STANDARD } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/container";
import { MotionReveal } from "@/components/shared/motion-reveal";

/**
 * SECTION 10 — Technical FAQ
 * Interactive recruiter-focused Q&A accordion grounded strictly in verified work.
 */
export function FaqSection() {
  const [openId, setOpenId] = React.useState<string>(
    TECHNICAL_FAQ_ITEMS[0]?.id ?? ""
  );
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="faq"
      aria-label="Technical FAQ"
      className="scroll-mt-24 border-t border-border bg-[#FAFBFD] py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Editorial Intro */}
          <MotionReveal className="space-y-3 lg:col-span-5">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-royal">
              {FAQ_HEADER.eyebrow}
            </span>
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-navy sm:text-4xl leading-[1.1]">
              Questions{" "}
              <span className="text-royal">Recruiters Ask.</span>
            </h2>
            <p className="max-w-md text-[15px] leading-relaxed text-secondary">
              {FAQ_HEADER.subtitle}
            </p>
          </MotionReveal>

          {/* Right Interactive Accordion */}
          <MotionReveal delay={0.05} className="lg:col-span-7">
            <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white shadow-(--shadow-card)">
              {TECHNICAL_FAQ_ITEMS.map((item, idx) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;

                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? "" : item.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-soft-blue/45 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-royal sm:px-7"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs font-bold text-royal">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[15px] font-bold tracking-tight text-navy sm:text-base">
                          {item.question}
                        </span>
                      </div>

                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 text-royal transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          initial={
                            prefersReducedMotion
                              ? false
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: "auto" }}
                          exit={
                            prefersReducedMotion
                              ? undefined
                              : { opacity: 0, height: 0 }
                          }
                          transition={{ duration: 0.22, ease: EASE_STANDARD }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 pl-12 text-[14.5px] leading-[1.72] text-body sm:px-7 sm:pb-6 sm:pl-14">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}

