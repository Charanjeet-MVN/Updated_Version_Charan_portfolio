"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CAPABILITIES_EXPLORATION,
  type EngineeringCapability,
} from "@/data/capabilities";
import { EASE_STANDARD } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { CapabilityEvidenceDiagram } from "./capabilities-diagrams";

interface CapabilitiesExperienceProps {
  capabilities: readonly EngineeringCapability[];
}

/**
 * Scroll-driven two-column Engineering Capabilities stage:
 * - Desktop (lg+): Compact ~68% left narrative chapters + ~32% sticky synchronized right panel
 * - Tablet/Mobile (<lg): Single-column chapters paired cleanly with inline technical diagrams
 * - Secondary accessible Technical Details overlay preserving full architecture & code evidence
 */
export function CapabilitiesExperience({
  capabilities,
}: CapabilitiesExperienceProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeNumber, setActiveNumber] = React.useState<string>(
    capabilities[0]?.number ?? "01"
  );
  const [isDetailsOpen, setIsDetailsOpen] = React.useState(false);
  const [modalFilter, setModalFilter] = React.useState<string>("all");

  const chapterRefs = React.useRef<Record<string, HTMLElement | null>>({});
  const ratiosRef = React.useRef<Map<string, number>>(new Map());
  const triggerBtnRef = React.useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = React.useRef<HTMLButtonElement | null>(null);

  // Single IntersectionObserver synchronizing left chapters -> right sticky panel
  React.useEffect(() => {
    const elements = capabilities
      .map((cap) => chapterRefs.current[cap.number])
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const ratios = ratiosRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.getAttribute("data-capability-number");
          if (id) {
            ratios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
          }
        }

        let bestId = "";
        let bestScore = 0;
        const targetCenter = window.innerHeight * 0.38;

        for (const cap of capabilities) {
          const ratio = ratios.get(cap.number) ?? 0;
          if (ratio <= 0) continue;
          const el = chapterRefs.current[cap.number];
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          const centerDist = Math.abs(
            rect.top + rect.height * 0.5 - targetCenter
          );
          // Favor centered active chapter with positive intersection ratio
          const score = ratio * 100 - centerDist * 0.04;
          if (score > bestScore) {
            bestScore = score;
            bestId = cap.number;
          }
        }

        if (bestId) {
          setActiveNumber((prev) => (prev === bestId ? prev : bestId));
        }
      },
      {
        rootMargin: "-24% 0px -44% 0px",
        threshold: [0, 0.2, 0.45, 0.7, 1],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      ratios.clear();
    };
  }, [capabilities]);

  const closeDetails = React.useCallback(() => {
    setIsDetailsOpen(false);
    window.requestAnimationFrame(() => {
      triggerBtnRef.current?.focus();
    });
  }, []);

  // Body scroll lock & Escape key handling for Technical Details overlay
  React.useEffect(() => {
    if (!isDetailsOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDetails();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isDetailsOpen, closeDetails]);

  const activeIndex = Math.max(
    0,
    capabilities.findIndex((c) => c.number === activeNumber)
  );
  const activeChapter = capabilities[activeIndex] ?? capabilities[0];
  const progressPercent =
    capabilities.length > 1
      ? ((activeIndex + 1) / capabilities.length) * 100
      : 100;

  const scrollToChapter = (chapterNumber: string) => {
    setActiveNumber(chapterNumber);
    const el = chapterRefs.current[chapterNumber];
    if (!el) return;
    el.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "center",
    });
  };

  const visibleOverlayChapters =
    modalFilter === "all"
      ? capabilities
      : capabilities.filter((c) => c.number === modalFilter);

  return (
    <div className="space-y-12 pt-8 sm:pt-10">
      {/* ===================================================================
          TWO-COLUMN SCROLL-DRIVEN MATRIX (~68% LEFT / ~32% STICKY RIGHT)
         =================================================================== */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,68%)_minmax(0,1fr)] lg:items-start lg:gap-10 xl:gap-12">
        {/* LEFT COLUMN — Compact Numbered Chapters with Slim Progress Rail */}
        <div className="relative lg:pl-9">
          {/* Desktop Slim Vertical Progress Indicator Rail */}
          <div
            aria-hidden="true"
            className="hidden lg:block lg:absolute lg:bottom-6 lg:left-1.5 lg:top-6 lg:w-[2px] lg:bg-border"
          >
            <div
              className="w-full bg-royal transition-[height] duration-300 ease-out"
              style={{ height: `${progressPercent}%` }}
            />
          </div>

          <div className="divide-y divide-border">
            {capabilities.map((cap) => {
              const isActive = cap.number === activeChapter?.number;

              return (
                <article
                  key={cap.number}
                  id={`capability-${cap.number}`}
                  data-capability-number={cap.number}
                  ref={(node) => {
                    chapterRefs.current[cap.number] = node;
                  }}
                  className="scroll-mt-28 py-7 first:pt-2 last:pb-2 sm:py-8"
                >
                  <div className="relative space-y-4">
                    {/* Interactive Step Node on Slim Progress Rail */}
                    <button
                      type="button"
                      onClick={() => scrollToChapter(cap.number)}
                      aria-label={`Jump to chapter ${cap.number}: ${cap.title}`}
                      className={cn(
                        "hidden lg:flex lg:absolute lg:-left-[39px] lg:top-1 lg:h-4 lg:w-4 lg:items-center lg:justify-center lg:rounded-full lg:border lg:transition-all lg:duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal",
                        isActive
                          ? "border-royal bg-royal shadow-[0_0_0_3px_rgba(37,99,235,0.16)]"
                          : "border-border-strong bg-white hover:border-royal"
                      )}
                    >
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full",
                          isActive ? "bg-white" : "bg-transparent"
                        )}
                      />
                    </button>

                    {/* Chapter Identification Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => scrollToChapter(cap.number)}
                          className={cn(
                            "font-mono text-xl font-bold tracking-[-0.04em] transition-colors sm:text-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal",
                            isActive
                              ? "text-royal"
                              : "text-navy/35 hover:text-royal"
                          )}
                        >
                          {cap.number}
                        </button>
                        <span
                          aria-hidden="true"
                          className="h-3.5 w-px bg-border"
                        />
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-navy">
                          {cap.title}
                        </span>
                      </div>

                      <span className="font-mono text-[10px] font-medium uppercase tracking-[0.15em] text-secondary">
                        {cap.category}
                      </span>
                    </div>

                    {/* Headline & Description */}
                    <div className="space-y-2">
                      <h3
                        className={cn(
                          "text-xl font-bold tracking-[-0.025em] leading-[1.2] transition-colors duration-200 sm:text-[23px]",
                          isActive ? "text-royal" : "text-navy"
                        )}
                      >
                        {cap.headline}
                      </h3>
                      <p className="max-w-[60ch] text-[14.5px] leading-[1.68] text-body sm:text-[15px]">
                        {cap.description}
                      </p>
                    </div>

                    {/* Project Connection Links */}
                    {cap.projectLinks && cap.projectLinks.length > 0 && (
                      <div className="border-l-2 border-royal/60 pl-3">
                        <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-secondary">
                          {cap.projectContextLabel ?? "Project Connection"}
                        </span>
                        <div className="mt-0.5 flex flex-wrap gap-x-4 gap-y-1">
                          {cap.projectLinks.map((proj) => (
                            <Link
                              key={proj.href}
                              href={proj.href}
                              className="inline-flex items-center gap-1 text-[13px] font-semibold text-navy transition-colors duration-150 hover:text-royal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
                            >
                              <span>{proj.label}</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5 shrink-0 text-royal"
                                aria-hidden="true"
                              />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Preserved Capability Bullets (Compact 2-Column Grid) */}
                    <ul className="grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2">
                      {cap.capabilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-[13px] leading-snug text-body"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-royal"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Compact Technology Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {cap.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center rounded-md border border-border bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-[11px] font-medium text-navy/90 transition-colors duration-150 hover:border-sky-ring hover:bg-accent-tint hover:text-royal"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Mobile/Tablet Inline Technical Panel (< lg only) */}
                    <div className="pt-2 lg:hidden">
                      <CapabilityEvidenceDiagram variant={cap.diagramVariant} />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN — Persistent Desktop Sticky Presentation Panel (~32%) */}
        {activeChapter && (
          <aside
            aria-label="Active capability technical diagram"
            className="hidden lg:block lg:sticky lg:top-24 lg:self-start"
          >
            <div className="space-y-3">
              {/* Synchronized Chapter Telemetry Header & Compact Selector */}
              <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-[#FAFBFD] px-3.5 py-2.5">
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-royal">
                    Active Panel · {activeChapter.number} / 0
                    {capabilities.length}
                  </span>
                  <span className="block truncate text-xs font-bold text-navy">
                    {activeChapter.title}
                  </span>
                </div>

                {/* Quick Interactive Chapter Switcher */}
                <div
                  role="group"
                  aria-label="Capability chapters"
                  className="flex shrink-0 items-center gap-1"
                >
                  {capabilities.map((cap) => {
                    const selected = cap.number === activeChapter.number;
                    return (
                      <button
                        key={cap.number}
                        type="button"
                        aria-pressed={selected}
                        aria-label={`View chapter ${cap.number}: ${cap.title}`}
                        onClick={() => scrollToChapter(cap.number)}
                        className={cn(
                          "h-6 w-6 rounded font-mono text-[10px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-royal",
                          selected
                            ? "bg-royal text-white"
                            : "bg-white text-secondary hover:bg-accent-tint hover:text-royal"
                        )}
                      >
                        {cap.number}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Single Active Technical Diagram (Clean height stability) */}
              <div className="min-h-[380px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeChapter.number}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, y: -6 }
                    }
                    transition={{ duration: 0.22, ease: EASE_STANDARD }}
                  >
                    <CapabilityEvidenceDiagram
                      variant={activeChapter.diagramVariant}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* ===================================================================
          PHASE 6 — SECONDARY TECHNICAL EXPLORATION ENTRY POINT
         =================================================================== */}
      <div className="border-t border-border pt-10 sm:pt-12">
        <div className="flex flex-col gap-6 rounded-xl border border-border bg-[#FAFBFD] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-royal">
              {CAPABILITIES_EXPLORATION.eyebrow}
            </span>
            <h3 className="text-xl font-bold tracking-[-0.025em] text-navy sm:text-2xl">
              {CAPABILITIES_EXPLORATION.heading}
            </h3>
            <p className="max-w-[58ch] text-[14.5px] leading-[1.68] text-body">
              {CAPABILITIES_EXPLORATION.supportingCopy}
            </p>
          </div>

          <button
            ref={triggerBtnRef}
            type="button"
            onClick={() => {
              setModalFilter("all");
              setIsDetailsOpen(true);
            }}
            className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-border-blue bg-white px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.12em] text-royal shadow-2xs transition-all duration-150 hover:border-royal hover:bg-royal hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
          >
            <span>{CAPABILITIES_EXPLORATION.buttonLabel}</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* ===================================================================
          ACCESSIBLE FULL TECHNICAL DETAILS OVERLAY
         =================================================================== */}
      {isDetailsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="skills-details-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeDetails();
            }
          }}
          className="fixed inset-0 z-50 overflow-y-auto bg-navy/50 p-3 backdrop-blur-xs sm:p-6"
        >
          <div className="mx-auto my-2 max-w-[1140px] overflow-hidden rounded-xl border border-border bg-white shadow-2xl sm:my-6">
            {/* Sticky Overlay Bar */}
            <div className="sticky top-0 z-20 flex flex-col gap-3 border-b border-border bg-white/95 px-5 py-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <div>
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-royal">
                  {CAPABILITIES_EXPLORATION.eyebrow}
                </p>
                <h2
                  id="skills-details-title"
                  className="text-lg font-bold tracking-[-0.02em] text-navy sm:text-xl"
                >
                  {CAPABILITIES_EXPLORATION.heading}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Chapter Filter Controls */}
                <div
                  role="group"
                  aria-label="Filter technical details by chapter"
                  className="flex flex-wrap items-center gap-1"
                >
                  <button
                    type="button"
                    aria-pressed={modalFilter === "all"}
                    onClick={() => setModalFilter("all")}
                    className={cn(
                      "rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors",
                      modalFilter === "all"
                        ? "border-royal bg-royal text-white"
                        : "border-border bg-[#F8FAFC] text-navy hover:border-sky-ring"
                    )}
                  >
                    All (06)
                  </button>
                  {capabilities.map((cap) => (
                    <button
                      key={cap.number}
                      type="button"
                      aria-pressed={modalFilter === cap.number}
                      onClick={() => setModalFilter(cap.number)}
                      className={cn(
                        "rounded-md border px-2 py-1 font-mono text-[11px] font-semibold transition-colors",
                        modalFilter === cap.number
                          ? "border-royal bg-royal text-white"
                          : "border-border bg-[#F8FAFC] text-navy hover:border-sky-ring"
                      )}
                    >
                      {cap.number}
                    </button>
                  ))}
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeDetails}
                  aria-label="Close technical details"
                  className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-navy transition-colors hover:border-royal hover:text-royal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
                >
                  <span>Close</span>
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Overlay Chapter Stack */}
            <div className="divide-y divide-border px-5 py-4 sm:px-7">
              {visibleOverlayChapters.map((cap) => (
                <section
                  key={cap.number}
                  aria-label={`${cap.number} ${cap.title}`}
                  className="grid grid-cols-1 gap-8 py-8 lg:grid-cols-12 lg:items-start"
                >
                  <div className="space-y-4 lg:col-span-5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-2xl font-bold text-royal">
                        {cap.number}
                      </span>
                      <span aria-hidden="true" className="h-4 w-px bg-border" />
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-secondary">
                        {cap.title} · {cap.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold tracking-[-0.02em] text-navy sm:text-2xl">
                      {cap.headline}
                    </h3>

                    <p className="text-[14.5px] leading-[1.7] text-body">
                      {cap.description}
                    </p>

                    {cap.projectLinks && cap.projectLinks.length > 0 && (
                      <div className="border-l-2 border-royal/60 pl-3">
                        <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-secondary">
                          {cap.projectContextLabel ?? "Project Connection"}
                        </span>
                        <div className="mt-1 flex flex-col gap-1">
                          {cap.projectLinks.map((proj) => (
                            <Link
                              key={proj.href}
                              href={proj.href}
                              onClick={() => setIsDetailsOpen(false)}
                              className="inline-flex w-fit items-center gap-1 text-[13.5px] font-semibold text-navy hover:text-royal"
                            >
                              <span>{proj.label}</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5 text-royal"
                                aria-hidden="true"
                              />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    <ul className="grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2">
                      {cap.capabilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-[13px] text-body"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-royal"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {cap.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center rounded-md border border-border bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-[11px] font-medium text-navy"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <CapabilityEvidenceDiagram variant={cap.diagramVariant} />
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
