"use client";

import * as React from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { DOCK_NAV_ITEMS, RESUME_CONFIG } from "@/data/site";
import { cn } from "@/lib/utils";

export interface FloatingNavDockProps {
  activePath?: string;
}

const SECTION_IDS = DOCK_NAV_ITEMS.map((item) => item.sectionId);

/**
 * Floating bottom navigation dock with horizontal scroll safety,
 * active section highlighting, and solid Royal Blue Resume PDF download button.
 */
export function FloatingNavDock({ activePath = "/" }: FloatingNavDockProps) {
  const [activeSection, setActiveSection] = React.useState<string>("home");

  React.useEffect(() => {
    if (activePath !== "/") return;

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        } else if (window.scrollY < 260) {
          setActiveSection("home");
        }
      },
      {
        rootMargin: "-22% 0px -58% 0px",
        threshold: [0.05, 0.2, 0.45],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [activePath]);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3.5 z-40 flex justify-center px-3">
      <nav
        aria-label="Floating quick navigation"
        className="pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-border/90 bg-white/95 p-1.5 shadow-[0_16px_40px_-10px_rgba(15,23,42,0.22)] backdrop-blur-md"
      >
        {DOCK_NAV_ITEMS.map((item) => {
          const isActive =
            activePath === "/"
              ? item.sectionId === activeSection
              : activePath === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[12px] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal",
                isActive
                  ? "bg-accent-tint font-semibold text-royal ring-1 ring-border-blue"
                  : "font-medium text-navy/85 hover:bg-soft-blue hover:text-royal"
              )}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-royal"
                />
              )}
              <span>{item.label}</span>
            </Link>
          );
        })}

        {RESUME_CONFIG.href && (
          <>
            <span aria-hidden="true" className="mx-0.5 h-4 w-px shrink-0 bg-border" />
            <a
              href={RESUME_CONFIG.href}
              download={RESUME_CONFIG.downloadFilename}
              aria-label={RESUME_CONFIG.downloadLabel}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-royal px-4 py-1.5 text-[12px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(37,99,235,0.65)] transition-colors hover:bg-royal-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
            >
              <span>{RESUME_CONFIG.label}</span>
              <Download className="h-3 w-3" aria-hidden="true" />
            </a>
          </>
        )}
      </nav>
    </div>
  );
}
