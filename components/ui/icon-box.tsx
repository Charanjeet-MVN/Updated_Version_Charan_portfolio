import * as React from "react";
import { cn } from "@/lib/utils";

export interface IconBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg";
  tone?: "blue" | "white";
}

const BOX_SIZES = {
  sm: "h-9 w-9 rounded-lg",
  md: "h-11 w-11 rounded-xl",
  lg: "h-12 w-12 rounded-xl",
} as const;

const BOX_TONES = {
  blue: "bg-accent-tint border border-border-blue text-royal",
  white: "bg-white border border-border text-royal shadow-2xs",
} as const;

/**
 * Rounded-square icon container matching capability highlights and strip items.
 */
export function IconBox({
  size = "md",
  tone = "blue",
  className,
  children,
  ...props
}: IconBoxProps) {
  return (
    <div
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        BOX_SIZES[size],
        BOX_TONES[tone],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

