import Link from "next/link";
import { ArrowRight, Building2, GraduationCap } from "lucide-react";
import {
  ABOUT_OPENING,
  CURRENT_FOCUS_CONTENT,
  EDUCATION_RECORD,
  TECHNICAL_TOOLKIT,
  WHAT_I_BUILD_CONTENT,
  WHO_I_AM_CONTENT,
} from "@/data/about";
import { Container } from "@/components/shared/container";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { Badge } from "@/components/ui/badge";
import { NeuralCore3D } from "./neural-core-3d";

/**
 * Refined editorial About section pairing concise AI/engineering storytelling
 * on the left with a layered 3D neural core visualization on the right.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About Me"
      className="scroll-mt-24 relative overflow-x-clip border-t border-border bg-[linear-gradient(180deg,#FFFFFF_0%,#F8FAFC_55%,#FFFFFF_100%)] py-16 sm:py-20 lg:py-24"
    >
      <Container className="space-y-12 lg:space-y-14">
        {/* Main Two-Column Composition */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Introduction & Approach */}
          <MotionReveal className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-royal" />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-royal">
                {ABOUT_OPENING.identifier}
              </span>
            </div>

            <h2 className="max-w-xl text-3xl font-bold tracking-[-0.03em] text-navy leading-[1.12] sm:text-4xl lg:text-[42px]">
              {ABOUT_OPENING.headingLead}{" "}
              <span className="text-royal">{ABOUT_OPENING.headingAccent}</span>
            </h2>

            <p className="border-l-2 border-royal pl-4 text-[15.5px] font-medium leading-relaxed text-navy/90 sm:text-base">
              {ABOUT_OPENING.introLine}
            </p>

            <div className="space-y-3.5 text-[15px] leading-[1.74] text-body sm:text-[15.5px]">
              {WHO_I_AM_CONTENT.paragraphs.map((item, idx) => (
                <p key={idx}>
                  {item.before}
                  <span className="font-semibold text-royal">
                    {item.highlight}
                  </span>
                  {item.middle}
                  {item.highlightTwo && (
                    <span className="font-semibold text-royal">
                      {item.highlightTwo}
                    </span>
                  )}
                  {item.after}
                </p>
              ))}
            </div>

            {/* Compact Verified Anchors: Current Focus & Academic Track */}
            <div className="grid grid-cols-1 gap-3 border-t border-border pt-5 sm:grid-cols-2">
              <div className="rounded-xl border border-border-blue/80 bg-soft-blue/65 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-royal">
                    <Building2 className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden="true" />
                    <span>Current Focus</span>
                  </span>
                  <Link
                    href={`/projects/${CURRENT_FOCUS_CONTENT.projectSlug}`}
                    aria-label="Explore MentiScope overview"
                    className="inline-flex items-center gap-1 font-mono text-[10.5px] font-semibold text-royal hover:text-royal-hover"
                  >
                    <span>MentiScope</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
                <p className="mt-1.5 text-xs font-semibold text-navy leading-snug">
                  {CURRENT_FOCUS_CONTENT.programName}
                </p>
                <p className="mt-0.5 text-[11.5px] text-secondary">
                  {CURRENT_FOCUS_CONTENT.roleDesignation}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-white/90 p-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-royal">
                  <GraduationCap className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden="true" />
                  <span>
                    {EDUCATION_RECORD.degreeTag} &middot;{" "}
                    {EDUCATION_RECORD.admissionYear}&ndash;2028
                  </span>
                </span>
                <p className="mt-1.5 text-xs font-semibold text-navy leading-snug">
                  CSE ({EDUCATION_RECORD.specialization})
                </p>
                <p className="mt-0.5 text-[11.5px] text-secondary">
                  {EDUCATION_RECORD.institution}, Kattankulathur
                </p>
              </div>
            </div>
          </MotionReveal>

          {/* Right Column: Floating 3D AI Engineering Visual */}
          <div className="lg:col-span-6">
            <NeuralCore3D />
          </div>
        </div>

        {/* Compact Integrated Workflow & Technical Toolkit Strip */}
        <MotionReveal delay={0.08}>
          <div className="overflow-hidden rounded-2xl border border-border bg-white/90 shadow-(--shadow-card) backdrop-blur-xs">
            {/* Top 4-Stage Engineering Approach Strip */}
            <div className="grid grid-cols-2 divide-y divide-border border-b border-border bg-soft-blue/50 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              {WHAT_I_BUILD_CONTENT.stages.map((stage) => (
                <div key={stage.number} className="px-4 py-3.5 sm:px-5">
                  <p className="font-mono text-[11px] font-bold tracking-wider text-navy">
                    <span className="text-royal">{stage.number}</span> &mdash;{" "}
                    {stage.label}
                  </p>
                  <p className="mt-1 text-[11.5px] leading-snug text-secondary">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Compact Categorized Technical Toolkit */}
            <div className="divide-y divide-border/80">
              {TECHNICAL_TOOLKIT.map((group) => (
                <div
                  key={group.id}
                  className="flex flex-col gap-2.5 px-5 py-3.5 sm:flex-row sm:items-center sm:gap-6 sm:px-6"
                >
                  <span className="w-44 shrink-0 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-navy">
                    {group.category}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((tech) => (
                      <Badge
                        key={tech}
                        variant="tech"
                        className="bg-soft-blue/70 px-2.5 py-1 text-xs text-navy"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
