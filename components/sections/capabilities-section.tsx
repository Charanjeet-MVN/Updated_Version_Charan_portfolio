import {
  CAPABILITIES_HEADER,
  ENGINEERING_CAPABILITIES,
} from "@/data/capabilities";
import { Container } from "@/components/shared/container";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { Badge } from "@/components/ui/badge";

/**
 * SECTION 03 — Engineering Capabilities ("Engineered at the Core")
 * Architectural 2x3 numbered specification matrix avoiding repetitive dashboard cards.
 */
export function CapabilitiesSection() {
  return (
    <section
      id="skills"
      aria-label="Engineering Capabilities"
      className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24"
    >
      <Container className="space-y-10">
        <MotionReveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2.5">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-royal">
              {CAPABILITIES_HEADER.eyebrow}
            </span>
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-navy sm:text-4xl lg:text-[42px] leading-[1.08]">
              Engineered at <span className="text-royal">the Core.</span>
            </h2>
          </div>

          <p className="max-w-xl text-[15px] leading-relaxed text-secondary">
            {CAPABILITIES_HEADER.subtitle}
          </p>
        </MotionReveal>

        <MotionReveal delay={0.05}>
          <div className="overflow-hidden rounded-2xl border border-border bg-border shadow-(--shadow-card)">
            <div className="grid grid-cols-1 gap-px md:grid-cols-2">
              {ENGINEERING_CAPABILITIES.map((cap) => (
                <article
                  key={cap.number}
                  className="group flex flex-col justify-between gap-6 bg-white p-6 transition-colors duration-200 hover:bg-[#FAFBFD] sm:p-8"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-bold tracking-wider text-royal">
                        {cap.number}
                      </span>
                      <span className="rounded-full border border-border-blue bg-accent-tint px-3 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-royal">
                        {cap.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold tracking-[-0.015em] text-navy leading-snug transition-colors group-hover:text-royal">
                      {cap.title}
                    </h3>

                    <p className="text-[14.5px] leading-[1.7] text-body">
                      {cap.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 border-t border-border/70 pt-4">
                    {cap.tags.map((tag) => (
                      <Badge key={tag} variant="tech" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}

