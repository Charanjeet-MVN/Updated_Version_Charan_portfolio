import * as React from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "status" | "category" | "tech" | "index";

const BADGE_VARIANTS: Record<BadgeVariant, string> = {
  status:
    "bg-accent-tint text-body border border-border-blue rounded-full px-3.5 py-1 text-xs font-medium",
  category:
    "bg-white/95 text-royal border border-border-blue rounded-full px-3 py-1 text-xs font-semibold shadow-2xs",
  tech: "bg-soft-blue text-body border border-border rounded-md px-2.5 py-1 text-xs font-medium",
  index:
    "bg-white/95 text-royal border border-border-blue rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-tight",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  dot?: boolean;
}

export function Badge({
  variant = "tech",
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 leading-none whitespace-nowrap",
        BADGE_VARIANTS[variant],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-royal"
        />
      )}
      {children}
    </span>
  );
}

