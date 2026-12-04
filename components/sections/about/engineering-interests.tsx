import { Brain, FlaskConical, Mic, Server } from "lucide-react";
import {
  ENGINEERING_INTERESTS,
  type EngineeringInterestItem,
} from "@/data/about";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { IconBox } from "@/components/ui/icon-box";

function InterestGlyph({ icon }: { icon: EngineeringInterestItem["icon"] }) {
  const props = {
    className: "h-5 w-5",
    strokeWidth: 1.75,
    "aria-hidden": true as const,
  };
  switch (icon) {
    case "brain":
      return <Brain {...props} />;
    case "mic":
      return <Mic {...props} />;
    case "server":
      return <Server {...props} />;
    case "flask":
      return <FlaskConical {...props} />;
  }
}

/**
 * "// ENGINEERING INTERESTS" numbered editorial grid without skill meters.
 */
export function EngineeringInterests() {
  return (
    <div className="space-y-8 border-t border-border pt-12">
      <MotionReveal>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-royal">
              {"// ENGINEERING INTERESTS"}
            </span>
            <h3 className="text-2xl font-bold tracking-[-0.025em] text-navy sm:text-[30px]">
              Domains I actively explore and build in.
            </h3>
          </div>
          <p className="text-xs font-medium text-secondary">
            Current engineering &amp; research curiosity areas
          </p>
        </div>
      </MotionReveal>

      <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2">
        {ENGINEERING_INTERESTS.map((interest, idx) => (
          <MotionReveal key={interest.number} delay={0.04 * idx}>
            <article className="group relative border-t-2 border-navy/15 pt-5 transition-colors duration-200 hover:border-royal">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-royal">
                      {interest.number}
                    </span>
                    <span aria-hidden="true" className="text-border-strong">
                      &mdash;
                    </span>
                    <h4 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-navy sm:text-[13px]">
                      {interest.title}
                    </h4>
                  </div>

                  <p className="text-[15px] leading-[1.68] text-body">
                    {interest.description}
                  </p>
                </div>

                <IconBox
                  size="md"
                  tone="blue"
                  className="transition-transform duration-200 group-hover:scale-105"
                >
                  <InterestGlyph icon={interest.icon} />
                </IconBox>
              </div>
            </article>
          </MotionReveal>
        ))}
      </div>
    </div>
  );
}

