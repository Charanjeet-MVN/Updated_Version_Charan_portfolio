import * as React from "react";
import { cn } from "@/lib/utils";

export type MonogramSize = "xs" | "sm" | "md" | "lg" | "xl";
export type MonogramTone = "tile" | "brand" | "inverse";

const SIZE_CLASSES: Record<MonogramSize, string> = {
  xs: "h-6 w-6",
  sm: "h-8 w-8",
  md: "h-9 w-9",
  lg: "h-12 w-12",
  xl: "h-16 w-16",
};

export interface CMMonogramProps extends React.SVGProps<SVGSVGElement> {
  size?: MonogramSize;
  tone?: MonogramTone;
}

/**
 * Custom geometric CM monogram combining C + M inside an electric-blue
 * rounded-square personal brand emblem.
 */
export function CMMonogram({
  size = "md",
  tone = "tile",
  className,
  ...props
}: CMMonogramProps) {
  const isTile = tone === "tile";
  const strokeColor =
    isTile || tone === "inverse" ? "#FFFFFF" : "#2563EB";

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="CM Monogram"
      className={cn(
        SIZE_CLASSES[size],
        "shrink-0",
        isTile && "drop-shadow-[0_4px_10px_rgba(37,99,235,0.28)]",
        className
      )}
      {...props}
    >
      {isTile && (
        <>
          <rect width="40" height="40" rx="10" fill="#2563EB" />
          <rect
            x="0.75"
            y="0.75"
            width="38.5"
            height="38.5"
            rx="9.25"
            stroke="#FFFFFF"
            strokeOpacity="0.18"
            strokeWidth="1.5"
          />
        </>
      )}

      {/* Geometric C */}
      <path
        d="M17.2 14.3C16.1 12.8 14.4 12 12.3 12C9.1 12 7 14.6 7 20C7 25.4 9.1 28 12.3 28C14.4 28 16.1 27.2 17.2 25.7"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Geometric M */}
      <path
        d="M21.4 28V12.6C21.4 12 22.15 11.75 22.55 12.25L27 20.5C27.2 20.85 27.6 20.85 27.8 20.5L32.25 12.25C32.65 11.75 33.4 12 33.4 12.6V28"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
