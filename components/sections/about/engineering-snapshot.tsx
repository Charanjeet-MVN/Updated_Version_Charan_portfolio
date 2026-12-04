import { VERIFIED_SNAPSHOT_METRICS } from "@/data/about";
import { MotionReveal } from "@/components/shared/motion-reveal";

/**
 * Refined horizontal engineering snapshot strip using verified portfolio data.
 */
export function EngineeringSnapshot() {
  return (
    <MotionReveal delay={0.06}>
      <div
        aria-label="Engineering Snapshot"
        className="overflow-hidden rounded-2xl border border-border bg-white shadow-(--shadow-strip)"
      >
        <ul className="grid grid-cols-1 divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {VERIFIED_SNAPSHOT_METRICS.map((metric) => (
            <li
              key={metric.id}
              className="flex items-baseline justify-between gap-4 px-6 py-6 sm:flex-col sm:items-start sm:justify-start sm:gap-2 sm:px-8 sm:py-7"
            >
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-3xl font-bold tracking-[-0.03em] text-navy sm:text-4xl">
                  {metric.value}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-royal"
                />
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-royal">
                  {metric.label}
                </p>
                <p className="mt-0.5 text-xs text-secondary">{metric.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </MotionReveal>
  );
}

