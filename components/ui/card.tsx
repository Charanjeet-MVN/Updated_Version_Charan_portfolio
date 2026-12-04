import * as React from "react";
import { cn } from "@/lib/utils";

export type CardVariant = "elevated" | "outlined" | "soft" | "interactive";

const CARD_VARIANTS: Record<CardVariant, string> = {
  elevated: "bg-white border border-border shadow-(--shadow-card)",
  outlined: "bg-white border border-border",
  soft: "bg-soft-blue border border-border-blue/70",
  interactive:
    "bg-white border border-border shadow-(--shadow-card) transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-ring hover:shadow-(--shadow-card-hover)",
};

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: "none" | "sm" | "md" | "lg";
}

const CARD_PADDING = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
} as const;

export function Card({
  variant = "elevated",
  padding = "md",
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl",
        CARD_VARIANTS[variant],
        CARD_PADDING[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

