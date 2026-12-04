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

const SECTION_IDS = PRIMARY_NAV_ITEMS.map((item) => item.sectionId);

/**
 * Sticky top navigation bar:
 * - Desktop (md+): CM monogram + Charanjeet MVN, smooth anchor links
 *   (About | Skills | Projects | Experience | Certifications & Recognition), Resume CTA.
 * - Mobile (<md): Minimal CM lockup + Resume pill (paired with mobile FloatingNavDock).
 */
export function SiteHeader({ activePath = "/" }: SiteHeaderProps) {
  const [activeSection, setActiveSection] = React.useState<string>("");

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
          setActiveSection("");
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
