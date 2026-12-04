import { Award, BadgeCheck, Briefcase, Star, Trophy } from "lucide-react";
import {
  ACADEMIC_CERTIFICATIONS,
  FEATURED_MERIT_SCHOLARSHIP,
  PROFESSIONAL_RECOGNITION,
  RECOGNITION_HEADER,
  TECHNICAL_RECOGNITION,
} from "@/data/achievements";
import { Container } from "@/components/shared/container";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { Badge } from "@/components/ui/badge";
import { IconBox } from "@/components/ui/icon-box";

/**
 * 05. Certifications & Recognition — Premium Achievement Showcase
 * Ordered hierarchy:
 * 1. Featured Merit Scholarship — ₹1,20,000 (Academic Recognition)
 * 2. Academic Certifications — NPTEL credentials
 * 3. Technical Recognition — HackerRank 5-Star Python
 * 4. Professional Recognition — IIT Madras AI Internship
 */
export function AchievementsSection() {
  return (
    <section
      id="recognition"
      aria-label="Certifications and Recognition"
      className="scroll-mt-24 border-t border-border bg-white py-16 sm:py-20 lg:py-24"
    >
      <span id="certifications" className="sr-only scroll-mt-24" />
      <span id="achievements" className="sr-only scroll-mt-24" />

      <Container className="space-y-10">
        {/* Section Header */}
        <MotionReveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2.5">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-royal">
              {RECOGNITION_HEADER.eyebrow}
            </span>
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-navy sm:text-4xl lg:text-[40px] leading-[1.08]">
              {RECOGNITION_HEADER.titleStart}{" "}
              <span className="text-royal">{RECOGNITION_HEADER.titleAccent}</span>
            </h2>
          </div>

          <p className="max-w-xl text-[15px] leading-relaxed text-secondary">
            {RECOGNITION_HEADER.subtitle}
          </p>
        </MotionReveal>

        {/* 1. Featured Merit Scholarship — ₹1,20,000 (Academic Recognition) */}
        <MotionReveal delay={0.04}>
          <article className="relative overflow-hidden rounded-2xl border border-border-blue bg-[linear-gradient(135deg,#FFFFFF_0%,#EFF6FF_58%,#DBEAFE_100%)] p-7 shadow-[0_22px_54px_-18px_rgba(37,99,235,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-ring sm:p-9 lg:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-14 -right-14 h-52 w-52 rounded-full bg-[radial-gradient(circle,_rgba(37,99,235,0.14)_0%,_transparent_70%)] blur-xl"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <IconBox size="md" tone="white" className="border-border-blue">
                    <Trophy
                      className="h-5 w-5 text-royal"
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                  </IconBox>
                  <span className="rounded-full border border-royal/25 bg-royal px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                    {FEATURED_MERIT_SCHOLARSHIP.category}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold tracking-[-0.02em] text-navy sm:text-[28px]">
                    {FEATURED_MERIT_SCHOLARSHIP.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-royal">
                    {FEATURED_MERIT_SCHOLARSHIP.institution} &middot;{" "}
                    {FEATURED_MERIT_SCHOLARSHIP.recognition}
                  </p>
                </div>

                <p className="max-w-2xl text-[15px] leading-[1.7] text-body">
                  {FEATURED_MERIT_SCHOLARSHIP.description}
                </p>
              </div>

              {/* Focal Amount Display */}
              <div className="flex flex-col items-start rounded-2xl border border-white/95 bg-white/90 px-6 py-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)] backdrop-blur-xs lg:col-span-5 lg:items-end lg:text-right sm:px-8 sm:py-7">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-secondary">
                  {FEATURED_MERIT_SCHOLARSHIP.awardLabel}
                </span>
                <p className="mt-2 font-mono text-4xl font-extrabold tracking-[-0.03em] text-royal sm:text-5xl">
                  {FEATURED_MERIT_SCHOLARSHIP.awardAmount}
                </p>
                <span className="mt-2 font-mono text-xs font-medium text-navy/75">
                  Academic Tuition Merit Award
                </span>
              </div>
            </div>
          </article>
        </MotionReveal>

        {/* 2. Academic Certifications — NPTEL Credentials */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-4 w-1 rounded-full bg-royal" />
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-navy">
              Academic Certifications
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {ACADEMIC_CERTIFICATIONS.map((cert, idx) => (
              <MotionReveal key={cert.id} delay={0.05 * idx} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-(--shadow-card) transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-ring hover:shadow-(--shadow-card-hover) sm:p-7">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <IconBox size="md" tone="blue">
                        <BadgeCheck
                          className="h-5 w-5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </IconBox>
                      <div className="flex items-center gap-2">
                        <Badge variant="category" className="shadow-none">
                          {cert.achievement}
                        </Badge>
                        {cert.score && (
                          <span className="rounded-full border border-royal/25 bg-accent-tint px-2.5 py-1 font-mono text-xs font-bold text-royal">
                            {cert.score}
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-secondary">
                        {cert.title}
                      </p>
                      <h4 className="mt-1 text-lg font-bold tracking-tight text-navy leading-snug">
                        {cert.course}
                      </h4>
                    </div>
                  </div>

                  <p className="mt-5 border-t border-border/80 pt-3.5 text-xs font-semibold text-royal">
                    {cert.institution}
                  </p>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>

        {/* 3. Technical Recognition & 4. Professional Recognition */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* 3. Technical Recognition — HackerRank 5-Star Python */}
          <MotionReveal delay={0.06} className="h-full">
            <div className="flex h-full flex-col space-y-3">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-4 w-1 rounded-full bg-royal" />
                <h3 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-navy">
                  Technical Recognition
                </h3>
              </div>

              <article className="flex flex-1 flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-(--shadow-card) transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-ring hover:shadow-(--shadow-card-hover) sm:p-7">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <IconBox size="md" tone="blue">
                      <Award className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </IconBox>
                    <div
                      aria-label="5 stars"
                      className="inline-flex items-center gap-1 rounded-full border border-border-blue bg-accent-tint px-3 py-1 text-royal"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-royal text-royal"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold tracking-tight text-navy">
                      {TECHNICAL_RECOGNITION.title}
                    </h4>
                    <p className="mt-1 text-sm text-body">
                      {TECHNICAL_RECOGNITION.achievement}
                    </p>
                  </div>
                </div>

                <p className="mt-5 border-t border-border/80 pt-3.5 font-mono text-xs font-semibold text-secondary">
                  Platform: {TECHNICAL_RECOGNITION.platform}
                </p>
              </article>
            </div>
          </MotionReveal>

          {/* 4. Professional Recognition — IIT Madras AI Internship */}
          <MotionReveal delay={0.1} className="h-full">
            <div className="flex h-full flex-col space-y-3">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-4 w-1 rounded-full bg-royal" />
                <h3 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-navy">
                  Professional Recognition
                </h3>
              </div>

              <article className="flex flex-1 flex-col justify-between rounded-2xl border border-border-blue bg-soft-blue/55 p-6 shadow-(--shadow-card) transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-ring hover:shadow-(--shadow-card-hover) sm:p-7">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <IconBox size="md" tone="white" className="border-border-blue">
                      <Briefcase
                        className="h-5 w-5 text-royal"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </IconBox>
                    <Badge variant="status" dot className="bg-white">
                      {PROFESSIONAL_RECOGNITION.status}
                    </Badge>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold tracking-tight text-navy">
                      {PROFESSIONAL_RECOGNITION.title}
                    </h4>
                    <p className="mt-1 text-sm text-body">
                      {PROFESSIONAL_RECOGNITION.recognition}
                    </p>
                  </div>
                </div>

                <p className="mt-5 border-t border-border-blue/80 pt-3.5 text-xs font-semibold text-royal">
                  {PROFESSIONAL_RECOGNITION.organization}
                </p>
              </article>
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
