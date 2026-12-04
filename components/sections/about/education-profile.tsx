import { GraduationCap, MapPin } from "lucide-react";
import { EDUCATION_RECORD } from "@/data/about";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { IconBox } from "@/components/ui/icon-box";

/**
 * "// EDUCATION" refined academic profile block without duplicating snapshot numbers.
 */
export function EducationProfile() {
  return (
    <div className="space-y-7 border-t border-border pt-12">
      <MotionReveal>
        <div className="space-y-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-royal">
            {"// EDUCATION"}
          </span>
          <h3 className="text-2xl font-bold tracking-[-0.025em] text-navy sm:text-[30px]">
            Academic Foundation
          </h3>
        </div>
      </MotionReveal>

      <MotionReveal delay={0.05}>
        <div className="relative border-l-2 border-sky-ring pl-6 sm:pl-8">
          <span
            aria-hidden="true"
            className="absolute -left-[7px] top-7 h-3 w-3 rounded-full border-2 border-royal bg-white"
          />

          <article className="rounded-2xl border border-border bg-white p-6 shadow-(--shadow-card) sm:p-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="flex items-start gap-4 lg:col-span-8">
                <IconBox size="lg" tone="blue" className="mt-0.5">
                  <GraduationCap
                    className="h-5 w-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </IconBox>

                <div className="space-y-1.5">
                  <span className="inline-block rounded-md border border-border-blue bg-accent-tint px-2 py-0.5 font-mono text-[11px] font-bold tracking-wider text-royal">
                    {EDUCATION_RECORD.degreeTag}
                  </span>
                  <h4 className="text-xl font-bold tracking-tight text-navy sm:text-[22px]">
                    {EDUCATION_RECORD.degreeTitle}
                  </h4>
                  <p className="text-[15px] font-semibold text-royal">
                    Specialization: {EDUCATION_RECORD.specialization}
                  </p>
                  <p className="pt-1 text-sm font-semibold text-navy">
                    {EDUCATION_RECORD.institution}
                  </p>
                  <p className="inline-flex items-center gap-1.5 text-xs text-secondary">
                    <MapPin
                      className="h-3.5 w-3.5 text-royal"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{EDUCATION_RECORD.location}</span>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-border pt-5 lg:col-span-4 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-secondary">
                    Admission Year
                  </p>
                  <p className="mt-1 font-mono text-lg font-bold text-navy">
                    {EDUCATION_RECORD.admissionYear}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-secondary">
                    Expected Graduation
                  </p>
                  <p className="mt-1 font-mono text-sm font-semibold text-royal">
                    {EDUCATION_RECORD.expectedGraduation}
                  </p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </MotionReveal>
    </div>
  );
}

