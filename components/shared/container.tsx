import * as React from "react";
import { cn } from "@/lib/utils";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "default" | "narrow" | "wide";
}

const MAX_WIDTHS = {
  narrow: "max-w-4xl",
  default: "max-w-[1220px]",
  wide: "max-w-[1360px]",
} as const;

export function Container({
  size = "default",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        MAX_WIDTHS[size],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

