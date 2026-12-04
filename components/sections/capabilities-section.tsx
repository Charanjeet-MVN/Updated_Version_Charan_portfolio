import {
  CAPABILITIES_OPENING,
  ENGINEERING_CAPABILITIES,
} from "@/data/capabilities";
import { Container } from "@/components/shared/container";
import { CapabilityReveal } from "./capabilities-diagrams";
import { CapabilitiesExperience } from "./capabilities-experience";

/**
 * SECTION 02 — Skills & Engineering Toolkit ("ENGINEERED THROUGH BUILDING.")
 * Scroll-driven editorial engineering capability showcase with sticky evidence panel
 * and secondary deep-dive technical archive overlay.
 */
export function CapabilitiesSection() {
  return (
    <section
      id="skills"
      aria-label="Engineering Capabilities"
      className="scroll-mt-24 overflow-x-clip bg-white py-16 sm:py-20 lg:py-24"
    >
      <Container>
        {/* ===================================================================
            OPENING — 02 / ENGINEERING TOOLKIT
           =================================================================== */}
        <header className="space-y-5 border-b border-border pb-10 sm:pb-12">
          <CapabilityReveal className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-6 bg-royal" />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-navy">
                <span className="text-royal">02</span> / ENGINEERING TOOLKIT
              </span>
            </div>

            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-secondary">
              {CAPABILITIES_OPENING.metadata}
            </span>
          </CapabilityReveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <CapabilityReveal delay={0.04} className="space-y-2.5 lg:col-span-7">
              <h2 className="text-[clamp(1.85rem,4.5vw,3.75rem)] font-bold uppercase tracking-[-0.038em] leading-[1.02] text-navy">
                {CAPABILITIES_OPENING.headingLead}{" "}
                <span className="block text-royal sm:inline">
                  {CAPABILITIES_OPENING.headingAccent}
                </span>
              </h2>
              <p className="text-lg font-semibold tracking-[-0.015em] text-navy/90 sm:text-xl">
                {CAPABILITIES_OPENING.subtitle}
              </p>
            </CapabilityReveal>

            <CapabilityReveal delay={0.08} className="space-y-3.5 lg:col-span-5">
              <span aria-hidden="true" className="block h-[2px] w-12 bg-royal" />
              <p className="max-w-[54ch] text-[15px] leading-[1.7] text-body sm:text-[15.5px]">
                {CAPABILITIES_OPENING.intro}
              </p>
            </CapabilityReveal>
          </div>
        </header>

        {/* Scroll-Driven Synchronized Capabilities Experience */}
        <CapabilitiesExperience capabilities={ENGINEERING_CAPABILITIES} />
      </Container>
    </section>
  );
}
