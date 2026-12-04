"use client";

import * as React from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { PRIMARY_NAV_ITEMS, RESUME_CONFIG } from "@/data/site";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/shared/brand-logo";
import { Container } from "@/components/shared/container";
import { Button, ButtonLink } from "@/components/ui/button";

export interface SiteHeaderProps {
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
 * Sticky top navigation bar:
 * - Desktop (md+): CM monogram + Charanjeet MVN, smooth anchor links
 *   (About | Skills | Projects | Experience | Certifications & Recognition), Resume CTA.
 * - Mobile (<md): Minimal CM lockup + Resume pill (paired with FloatingNavDock).
 */
export function SiteHeader({ activePath = "/" }: SiteHeaderProps) {
  const [activeSection, setActiveSection] = React.useState<string>("");

  React.useEffect(() => {
    if (activePath !== "/") return;

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const anchorY = Math.min(200, Math.max(120, Math.round(window.innerHeight * 0.25)));
      let current = "";

      for (const id of TRACKED_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          current = id;
        }
      }

      const next = current === "home" || window.scrollY < 100 ? "" : current;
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

  const isNavItemActive = (sectionId: string, href: string): boolean => {
    if (activePath === "/") {
      return sectionId === activeSection;
    }
    if (sectionId === "projects" && activePath.startsWith("/projects")) {
      return true;
    }
    if (sectionId === "about" && activePath.startsWith("/about")) {
      return true;
    }
    return activePath === href;
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-white/95 backdrop-blur-md">
      <Container size="wide" className="flex h-[72px] items-center justify-between gap-4">
        <BrandLogo size="md" href="/#home" />

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-4 lg:gap-7"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = isNavItemActive(item.sectionId, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative whitespace-nowrap py-1.5 text-[13px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal lg:text-[13.5px]",
                  isActive
                    ? "font-semibold text-royal"
                    : "font-medium text-navy/85 hover:text-royal"
                )}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-royal"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Resume Pill Action */}
        <div className="flex items-center">
          {RESUME_CONFIG.href ? (
            <ButtonLink
              href={RESUME_CONFIG.href}
              download={RESUME_CONFIG.downloadFilename}
              variant="outline-pill"
              size="sm"
              className="h-9 px-4 text-[13px] whitespace-nowrap"
            >
              <span>{RESUME_CONFIG.label}</span>
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
            </ButtonLink>
          ) : (
            <Button
              variant="outline-pill"
              size="sm"
              className="h-9 px-4 text-[13px] cursor-default"
              aria-disabled="true"
              title="Add your resume PDF to enable download"
            >
              <span>{RESUME_CONFIG.label}</span>
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          )}
        </div>
      </Container>
    </header>
  );
}
