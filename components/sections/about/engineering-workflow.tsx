"use client";

import { motion, useReducedMotion } from "framer-motion";
import { WHAT_I_BUILD_CONTENT } from "@/data/about";
import { EASE_STANDARD, VIEWPORT_ONCE } from "@/lib/motion";
import { MotionReveal } from "@/components/shared/motion-reveal";

/**
 * "// WHAT I BUILD" editorial section with a 4-stage horizontal workflow on desktop
 * and a vertical connected process on mobile.
 */
export function EngineeringWorkflow() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="space-y-8 border-t border-border pt-12">
      <MotionReveal>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-3 lg:col-span-5">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-royal">
              {WHAT_I_BUILD_CONTENT.label}
            </span>
            <h3 className="text-2xl font-bold tracking-[-0.025em] text-navy leading-tight sm:text-[32px]">
              {WHAT_I_BUILD_CONTENT.heading}
            </h3>
          </div>

          <div className="space-y-3 lg:col-span-7">
            <p className="text-base font-semibold leading-relaxed text-navy sm:text-[17px]">
              {WHAT_I_BUILD_CONTENT.lead}
            </p>
            <p className="text-[15px] leading-[1.72] text-body">
              {WHAT_I_BUILD_CONTENT.body}
            </p>
          </div>
        </div>
      </MotionReveal>

      {/* Desktop: Connected Horizontal 4-Stage Process */}
      <div className="hidden lg:block pt-2">
        <div className="relative">
          {/* Static & animated horizontal connector line */}
          <div
            aria-hidden="true"
            className="absolute top-5 right-10 left-10 h-[2px] bg-border"
          />
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, ease: EASE_STANDARD }}
            className="absolute top-5 right-10 left-10 h-[2px] origin-left bg-gradient-to-r from-royal via-sky-ring to-royal"
          />

          <div className="relative z-10 grid grid-cols-4 gap-6">
            {WHAT_I_BUILD_CONTENT.stages.map((stage, idx) => (
              <MotionReveal key={stage.number} delay={0.05 * idx}>
                <div className="flex flex-col">
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-royal bg-white font-mono text-xs font-bold text-royal shadow-2xs">
                    {stage.number}
                  </div>
                  <div className="rounded-xl border border-border bg-white p-5 shadow-(--shadow-card) transition-colors hover:border-sky-ring">
                    <h4 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-navy">
                      {stage.number} &mdash;{" "}
                      <span className="text-royal">{stage.label}</span>
                    </h4>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-secondary">
                      {stage.description}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile & Tablet: Vertical Process */}
      <div className="relative space-y-4 border-l-2 border-sky-ring pl-5 sm:pl-6 lg:hidden">
        {WHAT_I_BUILD_CONTENT.stages.map((stage) => (
          <div key={stage.number} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[27px] top-5 h-3 w-3 rounded-full border-2 border-royal bg-white sm:-left-[31px]"
            />
            <div className="rounded-xl border border-border bg-white p-4 shadow-(--shadow-card)">
              <h4 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-navy">
                {stage.number} &mdash;{" "}
                <span className="text-royal">{stage.label}</span>
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                {stage.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <p className="font-mono text-[11px] text-secondary">
        {WHAT_I_BUILD_CONTENT.scopeNote}
      </p>
    </div>
  );
}

