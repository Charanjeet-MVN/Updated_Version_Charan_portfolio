import {
  Code2,
  FlaskConical,
  GraduationCap,
  Trophy,
  Users,
} from "lucide-react";
import { OVERVIEW_STATISTICS, type OverviewStatItem } from "@/data/statistics";
import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/container";
import { MotionReveal } from "@/components/shared/motion-reveal";

function StatGlyph({ icon }: { icon: OverviewStatItem["icon"] }) {
  const props = {
    className: "h-5 w-5 shrink-0 text-royal",
    strokeWidth: 1.75,
    "aria-hidden": true as const,
  };

  switch (icon) {
    case "code":
      return <Code2 {...props} />;
    case "flask":
      return <FlaskConical {...props} />;
    case "trophy":
      return <Trophy {...props} />;
    case "users":
      return <Users {...props} />;
    case "graduation":
      return <GraduationCap {...props} />;
  }
}

/**
 * Five-column floating professional overview strip positioned directly below the hero.
 */
export function StatsStrip() {
  return (
    <section aria-label="Professional overview" className="relative z-20 -mt-4 pb-6 sm:-mt-6">
      <Container>
        <MotionReveal>
          <div className="overflow-hidden rounded-2xl border border-border bg-border shadow-(--shadow-strip)">
            <ul className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-5">
              {OVERVIEW_STATISTICS.map((item, index) => {
                const isLast = index === OVERVIEW_STATISTICS.length - 1;
                return (
                  <li
                    key={item.id}
                    className={cn(
                      "flex items-center gap-3.5 bg-white px-5 py-4.5 sm:px-6 sm:py-5",
                      isLast && "sm:col-span-2 lg:col-span-1"
                    )}
                  >
                    <StatGlyph icon={item.icon} />
                    <div className="min-w-0">
                      <p className="truncate text-[15px] font-bold tracking-[-0.01em] text-navy leading-snug">
                        {item.value}
                      </p>
                      <p className="mt-0.5 truncate text-[12.5px] font-medium text-secondary leading-snug">
                        {item.label}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}

