"use client";

import * as React from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { DOCK_NAV_ITEMS, RESUME_CONFIG } from "@/data/site";
import { cn } from "@/lib/utils";

export interface FloatingNavDockProps {
  activePath?: string;
}

const TRACKED_SECTION_IDS = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "recognition",
  "contact",
] as const;

/**
 * Floating bottom navigation dock with horizontal scroll safety,
 * deterministic active section highlighting, and solid Royal Blue Resume PDF button.
 */
export function FloatingNavDock({ activePath = "/" }: FloatingNavDockProps) {
  const [activeSection, setActiveSection] = React.useState<string>("home");

  React.useEffect(() => {
    if (activePath !== "/") return;

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;
      if (atBottom && document.getElementById("contact")) {
        setActiveSection((prev) => (prev === "contact" ? prev : "contact"));
        return;
      }

      const anchorY = Math.min(200, Math.max(120, Math.round(window.innerHeight * 0.25)));
      let current = "home";

      for (const id of TRACKED_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          current = id;
        }
      }

      const next = window.scrollY < 100 ? "home" : current;
      setActiveSection((prev) => (prev === next ? prev : next));
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.addEventListener("hashchange", scheduleUpdate);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, [activePath]);

  const isDockItemActive = (sectionId: string, href: string): boolean => {
    if (activePath === "/") {
      return sectionId === activeSection;
    }
    if (sectionId === "about" && activePath.startsWith("/about")) {
      return true;
    }
    if (sectionId === "projects" && activePath.startsWith("/projects")) {
      return true;
    }
    return activePath === href;
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(0.875rem+env(safe-area-inset-bottom))] z-40 flex justify-center px-3">
      <nav
        aria-label="Floating quick navigation"
        className="pointer-events-auto flex max-w-[calc(100vw-1.5rem)] items-center gap-1 overflow-x-auto rounded-full border border-border/90 bg-white/95 p-1.5 shadow-[0_16px_40px_-10px_rgba(15,23,42,0.22)] backdrop-blur-md"
      >
        {DOCK_NAV_ITEMS.map((item) => {
          const isActive = isDockItemActive(item.sectionId, item.href);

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
