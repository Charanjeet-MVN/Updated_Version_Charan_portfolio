"use client";

import { Code2, Cpu, FlaskConical, Zap } from "lucide-react";
import { HERO_CAPABILITIES, type CapabilityItem } from "@/data/site";
import { cn } from "@/lib/utils";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { IconBox } from "@/components/ui/icon-box";

function CapabilityGlyph({ icon }: { icon: CapabilityItem["icon"] }) {
  const iconProps = { className: "h-5 w-5", strokeWidth: 1.75, "aria-hidden": true as const };
  switch (icon) {
    case "cpu":
      return <Cpu {...iconProps} />;
    case "code":
      return <Code2 {...iconProps} />;
    case "flask":
      return <FlaskConical {...iconProps} />;
    case "zap":
      return <Zap {...iconProps} />;
  }
}

/**
 * Right-column vertical stack of four core engineering capability highlights.
 */
export function CapabilityList({ className }: { className?: string }) {
  return (
    <MotionReveal delay={0.1} className={cn("w-full", className)}>
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1 lg:gap-6">
        {HERO_CAPABILITIES.map((capability) => (
          <li
            key={capability.id}
            className="flex items-start gap-3.5"
          >
            <IconBox size="md" tone="blue" className="mt-0.5">
              <CapabilityGlyph icon={capability.icon} />
            </IconBox>
            <div className="min-w-0">
              <h2 className="text-[15px] font-bold tracking-[-0.01em] text-navy leading-snug">
                {capability.title}
              </h2>
              <p className="mt-0.5 text-[13px] leading-snug text-secondary">
                {capability.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </MotionReveal>
  );
}

