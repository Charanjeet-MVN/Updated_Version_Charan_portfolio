"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Layers,
  Users,
} from "lucide-react";
import {
  EXPERIENCE_ENTRIES,
  EXPERIENCE_HEADER,
  type ExperienceEntry,
} from "@/data/experience";
import { EASE_STANDARD, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/container";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { Badge } from "@/components/ui/badge";
import { IconBox } from "@/components/ui/icon-box";

function ExperienceGlyph({ icon }: { icon: ExperienceEntry["icon"] }) {
  const props = {
    className: "h-4.5 w-4.5",
    strokeWidth: 1.75,
    "aria-hidden": true as const,
  };
  switch (icon) {
    case "cpu":
      return <Cpu {...props} />;
    case "users":
      return <Users {...props} />;
  }
}

function EntryDetailBody({ entry }: { entry: ExperienceEntry }) {
  return (
    <div className="space-y-6">
      <p className="border-l-2 border-sky-ring pl-4 text-[15.5px] leading-[1.72] text-body">
        {entry.description}
      </p>

      <div className="space-y-3">
        <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-royal">
          {entry.contributionsTitle}
        </h4>

        {entry.contributions && (
          <ul className="space-y-2.5">
            {entry.contributions.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-lg border border-border/70 bg-soft-blue/40 px-4 py-2.5 text-[14.5px] leading-relaxed text-body transition-colors hover:border-border-blue hover:bg-accent-tint/40"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-royal"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {entry.subRoles && (
          <div className="divide-y divide-border/80 overflow-hidden rounded-xl border border-border bg-soft-blue/25">
            {entry.subRoles.map((sub) => (
              <div key={sub.id} className="space-y-2 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h5 className="text-[15px] font-bold tracking-tight text-navy">
                      {sub.role}
                    </h5>
                    <p className="text-xs font-semibold text-royal">
                      {sub.organization}
                    </p>
                  </div>
                  {sub.year && (
                    <span className="rounded-full border border-border-blue bg-accent-tint px-2.5 py-0.5 font-mono text-[11px] font-semibold text-royal">
                      {sub.year}
                    </span>
                  )}
                </div>

                <ul className="space-y-1.5 pt-1">
                  {sub.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-body"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-royal"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function EditorialMilestoneDetail({ entry }: { entry: ExperienceEntry }) {
  return (
    <article className="rounded-2xl border border-border bg-white p-7 shadow-(--shadow-card) lg:p-9">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Asymmetric Left Metadata Column (5 cols) */}
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-6 lg:col-span-5 lg:border-r lg:border-b-0 lg:pr-8 lg:pb-0">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-3xl font-bold tracking-tight text-royal/25">
                {entry.number}
              </span>
              {entry.period && (
                <span className="rounded-full border border-border-blue bg-accent-tint px-3 py-1 font-mono text-xs font-semibold text-royal">
                  {entry.period}
                </span>
              )}
            </div>

            <div className="space-y-1.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-secondary">
                {entry.title}
              </p>
              <h3 className="text-2xl font-bold tracking-[-0.02em] text-navy leading-snug">
                {entry.role}
              </h3>
            </div>

            <div className="space-y-2 pt-1">
              <div
                className={cn(
                  "inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold",
                  entry.organizationHighlight
                    ? "border-border-blue bg-accent-tint/90 text-navy"
                    : "border-border bg-soft-blue/70 text-navy"
                )}
              >
                <Building2
                  className="h-3.5 w-3.5 shrink-0 text-royal"
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
                <span>{entry.organization}</span>
              </div>

              {entry.organizationHighlight && (
                <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-royal">
                  {entry.organizationHighlight}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-secondary">
              {entry.tagsLabel}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {entry.tags.map((tag) => (
                <Badge key={tag} variant="tech" className="px-2.5 py-1 text-xs">
                  {tag}
                </Badge>
              ))}
            </div>

            {entry.internalLink && (
              <div className="pt-2">
                <Link
                  href={entry.internalLink.href}
                  className="group/link inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-royal transition-colors hover:text-royal-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal"
                >
                  <span>{entry.internalLink.label}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Asymmetric Right Narrative & Contributions Column (7 cols) */}
        <div className="lg:col-span-7">
          <EntryDetailBody entry={entry} />
        </div>
      </div>
    </article>
  );
}

/**
 * 04. Leadership & Experience
 * - Desktop: Connected horizontal timeline rail (01 Professional Experience — 02 Leadership & Community)
 *   with asymmetric editorial stage and View All Expanded toggle.
 * - Mobile/Tablet: Clean vertical timeline with collapsible details.
 */
export function ExperienceSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [showAllDesktop, setShowAllDesktop] = React.useState(false);
  const [expandedMobileId, setExpandedMobileId] = React.useState<string>(
    "professional-experience"
  );
  const prefersReducedMotion = useReducedMotion();

  const activeEntry = EXPERIENCE_ENTRIES[activeIndex] ?? EXPERIENCE_ENTRIES[0];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? EXPERIENCE_ENTRIES.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === EXPERIENCE_ENTRIES.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="experience"
      aria-label="Leadership and Experience"
      className="scroll-mt-24 border-t border-border bg-soft-blue/45 py-16 sm:py-20 lg:py-24"
    >
      <Container className="space-y-10">
        <MotionReveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2.5">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-royal">
                {EXPERIENCE_HEADER.eyebrow}
              </span>
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-navy sm:text-4xl lg:text-[40px] leading-[1.08]">
                Leadership &amp; <span className="text-royal">Experience.</span>
              </h2>
              <p className="max-w-2xl text-[15px] leading-relaxed text-secondary">
                {EXPERIENCE_HEADER.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAllDesktop((prev) => !prev)}
              className="hidden lg:inline-flex items-center gap-2 self-start rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-navy shadow-2xs transition-colors hover:border-sky-ring hover:bg-accent-tint hover:text-royal cursor-pointer"
            >
              <Layers className="h-3.5 w-3.5 text-royal" aria-hidden="true" />
              <span>
                {showAllDesktop ? "Interactive Timeline View" : "View All Expanded"}
              </span>
            </button>
          </div>
        </MotionReveal>

        {/* DESKTOP: Horizontal Editorial Timeline (lg+) */}
        <div className="hidden lg:block space-y-8">
          <div className="relative pt-2">
            {/* Static track spanning Node 01 to Node 02 */}
            <div
              aria-hidden="true"
              className="absolute top-[27px] left-5 h-[2px] w-[calc(50%+12px)] bg-border"
            />
            {/* Animated progression line */}
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.65, ease: EASE_STANDARD }}
              className="absolute top-[27px] left-5 h-[2px] w-[calc(50%+12px)] origin-left bg-gradient-to-r from-royal via-sky-ring to-royal"
            />

            <div className="relative z-10 grid grid-cols-2 gap-6">
              {EXPERIENCE_ENTRIES.map((entry, idx) => {
                const isSelected = !showAllDesktop && idx === activeIndex;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => {
                      setShowAllDesktop(false);
                      setActiveIndex(idx);
                    }}
                    aria-pressed={isSelected}
                    className="group flex flex-col items-start text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal cursor-pointer"
                  >
                    <div className="mb-4 flex items-center gap-2.5">
                      <span
                        className={cn(
                          "inline-flex h-10 w-10 items-center justify-center rounded-full border-2 font-mono text-xs font-bold transition-all duration-200",
                          isSelected || showAllDesktop
                            ? "border-royal bg-royal text-white shadow-[0_6px_18px_-4px_rgba(37,99,235,0.45)]"
                            : "border-sky-ring bg-white text-royal group-hover:border-royal group-hover:bg-accent-tint"
                        )}
                      >
                        {entry.number}
                      </span>
                      <span
                        className={cn(
                          "rounded-full border px-3 py-0.5 font-mono text-[11px] font-medium transition-colors",
                          isSelected
                            ? "border-border-blue bg-accent-tint text-royal"
                            : "border-border bg-white text-secondary"
                        )}
                      >
                        {entry.period ?? entry.title}
                      </span>
                    </div>

                    <div
                      className={cn(
                        "w-full rounded-xl border p-5 transition-all duration-200",
                        isSelected
                          ? "border-royal bg-white shadow-(--shadow-card-hover) -translate-y-0.5"
                          : "border-border bg-white/90 shadow-(--shadow-card) group-hover:-translate-y-0.5 group-hover:border-sky-ring group-hover:bg-white"
                      )}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-secondary">
                            {entry.title}
                          </p>
                          <h3 className="mt-0.5 truncate text-[17px] font-bold tracking-tight text-navy">
                            {entry.role}
                          </h3>
                          <p className="mt-0.5 truncate text-xs font-semibold text-royal">
                            {entry.organization}
                          </p>
                        </div>
                        <IconBox size="sm" tone="blue">
                          <ExperienceGlyph icon={entry.icon} />
                        </IconBox>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {showAllDesktop ? (
            <div className="space-y-6">
              {EXPERIENCE_ENTRIES.map((entry) => (
                <EditorialMilestoneDetail key={entry.id} entry={entry} />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeEntry.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: EASE_STANDARD }}
                >
                  <EditorialMilestoneDetail entry={activeEntry} />
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center justify-between pt-1">
                <span className="font-mono text-xs text-secondary">
                  Section {activeEntry.number} of{" "}
                  {String(EXPERIENCE_ENTRIES.length).padStart(2, "0")}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous experience track"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-navy transition-colors hover:border-sky-ring hover:bg-accent-tint hover:text-royal cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next experience track"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-navy transition-colors hover:border-sky-ring hover:bg-accent-tint hover:text-royal cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* MOBILE & TABLET: Vertical Timeline (< lg) */}
        <div className="relative space-y-6 border-l-2 border-sky-ring pl-5 sm:pl-7 lg:hidden">
          {EXPERIENCE_ENTRIES.map((entry) => {
            const isOpen = expandedMobileId === entry.id;
            return (
              <div key={entry.id} className="relative">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-[27px] top-6 h-3.5 w-3.5 rounded-full border-2 border-royal sm:-left-[35px]",
                    isOpen ? "bg-royal" : "bg-white"
                  )}
                />

                <article className="rounded-xl border border-border bg-white p-5 shadow-(--shadow-card) sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <IconBox size="sm" tone="blue" className="mt-0.5">
                        <ExperienceGlyph icon={entry.icon} />
                      </IconBox>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-royal">
                            {entry.number} &middot; {entry.title}
                          </span>
                          {entry.period && (
                            <span className="rounded-full border border-border-blue bg-accent-tint px-2 py-0.5 font-mono text-[11px] font-semibold text-royal">
                              {entry.period}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-0.5 text-lg font-bold text-navy leading-snug">
                          {entry.role}
                        </h3>
                        <p className="mt-0.5 text-xs font-semibold text-royal">
                          {entry.organization}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setExpandedMobileId(isOpen ? "" : entry.id)
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-soft-blue/70 px-3 py-1.5 text-xs font-semibold text-navy transition-colors hover:border-sky-ring hover:text-royal cursor-pointer"
                    >
                      <span>{isOpen ? "Hide" : "Details"}</span>
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {entry.tags.map((tag) => (
                      <Badge key={tag} variant="tech">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, height: 0 }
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
                        <div className="mt-4 border-t border-border pt-4">
                          <EntryDetailBody entry={entry} />

                          {entry.internalLink && (
                            <div className="mt-4">
                              <Link
                                href={entry.internalLink.href}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal hover:text-royal-hover"
                              >
                                <span>{entry.internalLink.label}</span>
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
