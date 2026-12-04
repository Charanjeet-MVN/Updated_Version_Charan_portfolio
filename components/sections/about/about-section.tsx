import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  ABOUT_CHAPTER_INTRO,
  ABOUT_CLOSING_CHAPTER,
  ABOUT_EXPERIENCE_CHAPTER,
  ABOUT_INTERESTS_CHAPTER,
  ABOUT_MINDSET_CHAPTER,
} from "@/data/about";
import { Container } from "@/components/shared/container";
import { EditorialLineReveal, EditorialReveal } from "./about-motion";

/**
 * Compact Editorial Five-Part About Experience ("THE ENGINEERING PROFILE"):
 * 01 / Introduction — "BEYOND THE MODEL. INTO THE MAKING."
 * 02 / Mindset — Three connected principles (Understand · Connect · Create Impact)
 * 03 / Technical Direction — Four non-repetitive interest areas
 * 04 / Beyond the Code — MentiScope (NIRMAAN, IIT Madras) & ACM-W SRM
 * 05 / Closing Signature — Deep navy statement leading cleanly to #skills
 */
export function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About Charanjeet MVN"
      className="scroll-mt-24 overflow-x-clip bg-white"
    >
      {/* =====================================================================
          PART 01 — THE INTRODUCTION & IDENTITY COLOPHON
         ===================================================================== */}
      <div className="bg-white py-12 sm:py-14 lg:py-16">
        <Container className="space-y-8 lg:space-y-10">
          <EditorialReveal className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
            <div className="inline-flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-5 bg-royal" />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-navy">
                <span className="text-royal">01</span> / ABOUT
              </span>
            </div>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-secondary">
              {ABOUT_CHAPTER_INTRO.coordinate}
            </span>
          </EditorialReveal>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            {/* Left: Main Editorial Headline & Concise Introduction */}
            <header className="space-y-5 lg:col-span-8">
              <h2 className="text-[clamp(1.75rem,4.3vw,3.65rem)] font-bold uppercase tracking-[-0.04em] leading-[0.98] text-navy">
                <EditorialLineReveal delay={0.03}>
                  {ABOUT_CHAPTER_INTRO.headlineLineOneLead}{" "}
                  <span className="whitespace-nowrap text-royal">
                    {ABOUT_CHAPTER_INTRO.headlineLineOneAccent}
                  </span>
                </EditorialLineReveal>
                <EditorialLineReveal delay={0.09} className="mt-1">
                  {ABOUT_CHAPTER_INTRO.headlineLineTwoLead}{" "}
                  <span className="whitespace-nowrap text-royal">
                    {ABOUT_CHAPTER_INTRO.headlineLineTwoAccent}
                  </span>
                </EditorialLineReveal>
              </h2>

              <EditorialReveal delay={0.14} className="max-w-[58ch] space-y-2.5">
                <p className="text-base font-medium leading-[1.65] text-navy sm:text-[17.5px]">
                  {ABOUT_CHAPTER_INTRO.paragraphs[0]}
                </p>
                <p className="text-[15px] leading-[1.7] text-body sm:text-[15.5px]">
                  {ABOUT_CHAPTER_INTRO.paragraphs[1]}
                </p>
              </EditorialReveal>
            </header>

            {/* Right: Restrained Identity Colophon */}
            <EditorialReveal
              delay={0.18}
              className="border-l border-border pl-5 lg:col-span-4 lg:mb-1"
            >
              <dl className="space-y-3">
                {ABOUT_CHAPTER_INTRO.profileColophon.map((row) => (
                  <div key={row.label} className="space-y-0.5">
                    <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-royal">
                      {row.label}
                    </dt>
                    <dd className="text-[13.5px] font-medium text-navy">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </EditorialReveal>
          </div>
        </Container>
      </div>

      {/* =====================================================================
          PART 02 — THE ENGINEERING MINDSET (3-COLUMN CONNECTED STRIP)
         ===================================================================== */}
      <div className="border-t border-border bg-[#FAFBFD] py-10 sm:py-12">
        <Container className="space-y-6">
          <EditorialReveal className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-royal">
                {ABOUT_MINDSET_CHAPTER.label}
              </p>
              <h3 className="text-xl font-bold uppercase tracking-[-0.025em] text-navy sm:text-2xl">
                {ABOUT_MINDSET_CHAPTER.headlineLead}{" "}
                <span className="text-royal">
                  {ABOUT_MINDSET_CHAPTER.headlineAccent}
                </span>
              </h3>
            </div>
          </EditorialReveal>

          <EditorialReveal delay={0.05}>
            <ol className="grid grid-cols-1 divide-y divide-border border-y border-border bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
              {ABOUT_MINDSET_CHAPTER.items.map((item) => (
                <li
                  key={item.number}
                  className="group relative px-5 py-5 transition-colors duration-200 hover:bg-[#FAFBFD] sm:px-6 sm:py-6"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 top-0 h-[2px] w-0 bg-royal transition-all duration-300 group-hover:w-full"
                  />
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xl font-bold tracking-[-0.04em] text-navy/30 transition-colors duration-200 group-hover:text-royal">
                      {item.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-border-strong"
                    >
                      &mdash;
                    </span>
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-navy transition-colors duration-200 group-hover:text-royal">
                      {item.tag}
                    </span>
                  </div>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-body">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </EditorialReveal>
        </Container>
      </div>

      {/* =====================================================================
          PART 03 — TECHNICAL DIRECTION (CONNECTED HORIZONTAL MAP)
         ===================================================================== */}
      <div className="border-t border-border bg-white py-10 sm:py-12">
        <Container className="space-y-6">
          <EditorialReveal className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-royal">
                {ABOUT_INTERESTS_CHAPTER.label}
              </p>
              <h3 className="text-xl font-bold uppercase tracking-[-0.025em] text-navy sm:text-2xl">
                {ABOUT_INTERESTS_CHAPTER.headlineLead}{" "}
                <span className="text-royal">
                  {ABOUT_INTERESTS_CHAPTER.headlineAccent}
                </span>
              </h3>
            </div>
          </EditorialReveal>

          <EditorialReveal delay={0.05}>
            <div className="grid grid-cols-1 gap-6 pt-1 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:border-t lg:border-border lg:pt-6">
              {ABOUT_INTERESTS_CHAPTER.areas.map((area) => (
                <div
                  key={area.number}
                  className="group relative border-t border-border pt-4 lg:border-t-0 lg:pt-1"
                >
                  {/* Node Anchor on Shared Desktop Top Border */}
                  <span
                    aria-hidden="true"
                    className="hidden lg:flex lg:absolute lg:-top-[29px] lg:left-0 lg:h-2 lg:w-2 lg:rounded-full lg:border lg:border-royal lg:bg-white lg:transition-colors lg:duration-200 lg:group-hover:bg-royal"
                  />
                  <div className="space-y-1.5">
                    <span className="block font-mono text-[11px] font-bold tracking-[0.16em] text-royal">
                      {area.number}
                    </span>
                    <h4 className="text-[15.5px] font-bold tracking-[-0.015em] text-navy transition-colors duration-150 group-hover:text-royal">
                      {area.title}
                    </h4>
                    <p className="text-[13.5px] leading-snug text-secondary">
                      {area.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </EditorialReveal>
        </Container>
      </div>

      {/* =====================================================================
          PART 04 — BEYOND THE CODE (TWO COMPACT ALIGNED ASSOCIATIONS)
         ===================================================================== */}
      <div className="border-t border-border bg-[#FAFBFD] py-10 sm:py-12">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <EditorialReveal className="space-y-2 lg:col-span-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-royal">
                {ABOUT_EXPERIENCE_CHAPTER.label}
              </p>
              <h3 className="text-xl font-bold uppercase tracking-[-0.025em] leading-[1.15] text-navy sm:text-2xl">
                {ABOUT_EXPERIENCE_CHAPTER.headlineLead}{" "}
                <span className="text-royal">
                  {ABOUT_EXPERIENCE_CHAPTER.headlineAccent}
                </span>
              </h3>
            </EditorialReveal>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:col-span-8">
              {ABOUT_EXPERIENCE_CHAPTER.entries.map((entry, idx) => (
                <EditorialReveal
                  key={entry.number}
                  delay={idx * 0.06}
                  className={
                    idx === 0
                      ? "space-y-2 border-l-2 border-royal pl-4"
                      : "space-y-2 border-l-2 border-border-strong pl-4 transition-colors duration-200 hover:border-royal"
                  }
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-base font-bold tracking-[-0.02em] text-navy sm:text-[17px]">
                      {entry.organization}
                    </h4>
                    {entry.period && (
                      <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-secondary">
                        {entry.period}
                      </span>
                    )}
                  </div>

                  <p className="text-xs font-semibold text-royal">
                    {entry.context}
                  </p>

                  <p className="text-[13.5px] leading-[1.6] text-body">
                    {entry.number === "02"
                      ? `${entry.role}. ${entry.description}`
                      : entry.description}
                  </p>

                  {entry.projectHref && (
                    <Link
                      href={entry.projectHref}
                      className="inline-flex items-center gap-1 pt-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-navy transition-colors hover:text-royal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
                    >
                      <span>Project Overview</span>
                      <ArrowUpRight className="h-3 w-3 text-royal" aria-hidden="true" />
                    </Link>
                  )}
                </EditorialReveal>
              ))}
            </div>
          </div>
        </Container>
      </div>

      {/* =====================================================================
          PART 05 — THE SIGNATURE
         ===================================================================== */}
      <div className="relative overflow-hidden border-y border-slate-800 bg-[#0F172A] py-12 text-white sm:py-14 lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:48px_48px]"
        />

        <Container className="relative z-10 space-y-6">
          <h3 className="text-[clamp(1.4rem,3.1vw,2.5rem)] font-bold uppercase tracking-[-0.035em] leading-[1.1] text-white text-balance">
            <EditorialLineReveal delay={0.03}>
              {ABOUT_CLOSING_CHAPTER.lineOne}
            </EditorialLineReveal>
            <EditorialLineReveal
              delay={0.09}
              className="mt-1 text-[#3B82F6]"
            >
              {ABOUT_CLOSING_CHAPTER.lineTwo}
            </EditorialLineReveal>
          </h3>

          <EditorialReveal
            delay={0.14}
            className="flex flex-col gap-4 border-t border-slate-800 pt-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="text-[15px] font-medium tracking-[-0.01em] text-slate-300 sm:text-base">
              {ABOUT_CLOSING_CHAPTER.supportingLine}
            </p>

            <Link
              href={`/${ABOUT_CLOSING_CHAPTER.nextAnchorHref}`}
              className="group inline-flex w-fit items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-300 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
            >
              <span>{ABOUT_CLOSING_CHAPTER.nextAnchorLabel}</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-[#3B82F6] transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </EditorialReveal>
        </Container>
      </div>
    </section>
  );
}
