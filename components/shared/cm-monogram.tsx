import * as React from "react";
import { cn } from "@/lib/utils";

export type MonogramSize = "xs" | "sm" | "md" | "lg" | "xl";
export type MonogramTone = "brand" | "inverse" | "tile";

const SIZE_CLASSES: Record<MonogramSize, string> = {
  xs: "h-4 w-5",
  sm: "h-5 w-7",
  md: "h-7 w-9",
  lg: "h-9 w-12",
  xl: "h-12 w-16",
};

const TILE_SIZE_CLASSES: Record<MonogramSize, string> = {
  xs: "h-6 w-6 rounded-md p-1",
  sm: "h-8 w-8 rounded-lg p-1.5",
  md: "h-10 w-10 rounded-xl p-2",
  lg: "h-12 w-12 rounded-xl p-2.5",
  xl: "h-16 w-16 rounded-2xl p-3",
};

export interface CMMonogramProps extends React.SVGProps<SVGSVGElement> {
  size?: MonogramSize;
  tone?: MonogramTone;
}

/**
 * Custom geometric CM monogram matching the approved brand identity.
 */
export function CMMonogram({
  size = "md",
  tone = "brand",
  className,
  ...props
}: CMMonogramProps) {
  const strokeColor = tone === "inverse" || tone === "tile" ? "#FFFFFF" : "#2563EB";

  const svg = (
    <svg
      viewBox="0 0 44 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="CM Monogram"
      className={cn(
        tone === "tile" ? "h-full w-full" : SIZE_CLASSES[size],
        "shrink-0",
        tone !== "tile" && className
      )}
      {...props}
    >
      {/* Geometric C */}
      <path
        d="M19.5 8.5C17.8 6.3 15.2 5 12.2 5C6.9 5 3 9.2 3 16C3 22.8 6.9 27 12.2 27C15.2 27 17.8 25.7 19.5 23.5"
        stroke={strokeColor}
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Geometric M */}
      <path
        d="M23.5 26.2V6.4C23.5 5.6 24.5 5.2 25.1 5.8L31.4 13.6C31.8 14.1 32.6 14.1 33 13.6L39.3 5.8C39.9 5.2 40.9 5.6 40.9 6.4V26.2"
        stroke={strokeColor}
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  if (tone === "tile") {
    return (
      <span
        className={cn(
          "inline-flex items-center justify-center bg-royal shadow-xs",
          TILE_SIZE_CLASSES[size],
          className
        )}
      >
        {svg}
      </span>
    );
  }

  return svg;
}

