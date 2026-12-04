import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { CURRENT_FOCUS_CONTENT } from "@/data/about";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { Badge } from "@/components/ui/badge";

/**
 * "// CURRENT FOCUS" editorial panel highlighting active MentiScope work
 * at the NIRMAAN Pre-Incubator, IIT Madras.
 */
export function CurrentFocus() {
  return (
    <div className="space-y-6 border-t border-border pt-12">
      <MotionReveal>
        <div className="space-y-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-royal">
            {CURRENT_FOCUS_CONTENT.label}
          </span>
          <h3 className="text-2xl font-bold tracking-[-0.025em] text-navy sm:text-[32px]">
            {CURRENT_FOCUS_CONTENT.heading}
          </h3>
        </div>
      </MotionReveal>

      <MotionReveal delay={0.05}>
        <div className="relative overflow-hidden rounded-2xl border border-border-blue bg-[linear-gradient(135deg,#FFFFFF_0%,#EFF6FF_62%,#F4F7FC_100%)] p-6 shadow-(--shadow-card) sm:p-8 lg:p-10">
          {/* Subtle Architectural Corner Grid Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full border border-sky-ring/40"
          />

          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* Left Narrative & Highlights */}
            <div className="space-y-5 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                {CURRENT_FOCUS_CONTENT.highlights.map((tag, index) => (
                  <span
                    key={tag}
                    className={
                      index === 0
                        ? "rounded-md border border-royal/25 bg-royal px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-white"
                        : "rounded-md border border-border-blue bg-white px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-royal"
                    }
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-[16px] leading-[1.72] text-navy/90 sm:text-[17px]">
                {CURRENT_FOCUS_CONTENT.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-secondary">
                  <Building2
                    className="h-4 w-4 text-royal"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>
                    Role:{" "}
                    <strong className="text-navy">
                      {CURRENT_FOCUS_CONTENT.roleDesignation}
                    </strong>
                  </span>
                </span>

                <Link
                  href={`/projects/${CURRENT_FOCUS_CONTENT.projectSlug}`}
                  className="group/link inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-royal transition-colors hover:text-royal-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal"
                >
                  <span>Project Overview</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Right Focus Areas List */}
            <div className="rounded-xl border border-border-blue/80 bg-white/90 p-5 sm:p-6 lg:col-span-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-royal">
                Active Focus Areas
              </p>
              <ul className="mt-3.5 space-y-2.5">
                {CURRENT_FOCUS_CONTENT.focusAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-center justify-between gap-3 border-b border-border/70 pb-2 text-sm font-medium text-navy last:border-b-0 last:pb-0"
                  >
                    <span>{area}</span>
                    <Badge variant="index" className="text-[10px]">
                      Active
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </MotionReveal>
    </div>
  );
}

