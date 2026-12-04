"use client";

import { ArrowDown } from "lucide-react";

/**
 * Circular animated technical identity stamp:
 * "BUILD • EXPLORE • ENGINEER • INNOVATE •"
 */
export function RotatingTechStamp({ href = "#projects" }: { href?: string }) {
  return (
    <a
      href={href}
      aria-label="Scroll to Projects"
      className="group relative inline-flex h-24 w-24 items-center justify-center rounded-full border border-border-blue/80 bg-white/85 shadow-(--shadow-card) backdrop-blur-xs transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal sm:h-28 sm:w-28"
    >
      <svg
        viewBox="0 0 120 120"
        className="h-full w-full p-1.5 motion-safe:animate-[spin_24s_linear_infinite] group-hover:[animation-play-state:paused]"
        aria-hidden="true"
      >
        <defs>
          <path
            id="cm-tech-ring"
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text
          fill="#2563EB"
          fontSize="9.3"
          fontWeight="700"
          letterSpacing="2.35"
          className="font-mono uppercase"
        >
          <textPath href="#cm-tech-ring" startOffset="0%">
            BUILD • EXPLORE • ENGINEER • INNOVATE •
          </textPath>
        </text>
      </svg>

      {/* Center Core Arrow */}
      <span className="absolute inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-blue bg-accent-tint text-royal transition-colors duration-200 group-hover:bg-royal group-hover:text-white">
        <ArrowDown
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
          strokeWidth={2}
          aria-hidden="true"
        />
      </span>
    </a>
  );
}

