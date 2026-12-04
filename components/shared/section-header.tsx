import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionHref?: string;
  className?: string;
}

/**
 * Approved section heading featuring a vertical royal-blue accent bar
 * and optional right-aligned action link.
 */
export function SectionHeader({
  title,
  subtitle,
  actionLabel,
  actionHref,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="mt-1 h-6 w-1 shrink-0 rounded-full bg-royal"
        />
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-[28px] leading-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-sm text-secondary sm:text-[15px]">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-royal transition-colors hover:text-royal-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

