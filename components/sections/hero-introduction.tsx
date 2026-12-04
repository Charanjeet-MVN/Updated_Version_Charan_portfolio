"use client";

import { ArrowRight, Download, Mail } from "lucide-react";
import {
  HERO_CONTENT,
  RESUME_CONFIG,
  SITE_IDENTITY,
  SOCIAL_LINKS,
  type SocialLinkItem,
} from "@/data/site";
import { cn } from "@/lib/utils";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function SocialGlyph({ id }: { id: SocialLinkItem["id"] }) {
  const iconClass = "h-[19px] w-[19px]";
  switch (id) {
    case "github":
      return <GitHubIcon className={iconClass} />;
    case "linkedin":
      return <LinkedInIcon className={iconClass} />;
    case "email":
      return <Mail className={iconClass} strokeWidth={1.85} />;
  }
}

export function HeroIntroduction({ className }: { className?: string }) {
  return (
    <MotionReveal className={cn("space-y-4 sm:space-y-5", className)}>
      <Badge variant="status" dot className="px-3.5 py-1.5 text-[12.5px]">
        {HERO_CONTENT.badge}
      </Badge>

      <div className="space-y-2.5">
        <h1 className="text-[40px] font-bold tracking-[-0.03em] text-navy sm:text-[48px] xl:text-[54px] leading-[1.04]">
          {SITE_IDENTITY.firstName}{" "}
          <span className="text-royal">{SITE_IDENTITY.lastName}</span>
        </h1>

        <p className="text-[24px] font-bold tracking-[-0.025em] text-navy sm:text-[28px] xl:text-[31px] leading-[1.18]">
          {HERO_CONTENT.headlineStart}
          <br className="hidden sm:inline" />{" "}
          {HERO_CONTENT.headlineAccentPrefix}
          <span className="text-royal">{HERO_CONTENT.headlineAccent}</span>
        </p>
      </div>

      <p className="max-w-[465px] border-l-[2.5px] border-sky-ring pl-4 text-[15px] leading-[1.65] text-body">
        {HERO_CONTENT.bio}
      </p>
    </MotionReveal>
  );
}

export function HeroActions({ className }: { className?: string }) {
  return (
    <MotionReveal delay={0.08} className={cn("space-y-5", className)}>
      {/* Primary & Secondary CTAs */}
      <div className="flex flex-wrap items-center gap-3.5">
        {HERO_CONTENT.primaryCta.isAvailableInPhase ? (
          <ButtonLink
            href={HERO_CONTENT.primaryCta.href}
            variant="primary"
            size="md"
            className="px-6"
          >
            <span>{HERO_CONTENT.primaryCta.label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        ) : (
          <Button
            variant="primary"
            size="md"
            className="px-6 cursor-default"
            aria-disabled="true"
            title="Projects section will be added in an upcoming phase"
          >
            <span>{HERO_CONTENT.primaryCta.label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        )}

        {RESUME_CONFIG.href ? (
          <ButtonLink
            href={RESUME_CONFIG.href}
            download
            variant="secondary"
            size="md"
            className="px-5"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{RESUME_CONFIG.downloadLabel}</span>
          </ButtonLink>
        ) : (
          <Button
            variant="secondary"
            size="md"
            className="px-5 cursor-default"
            aria-disabled="true"
            title="Add your resume PDF to enable download"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{RESUME_CONFIG.downloadLabel}</span>
          </Button>
        )}
      </div>

      {/* Social Links */}
      <div
        aria-label="Social links"
        className="flex items-center gap-2"
      >
        {SOCIAL_LINKS.map((item) => {
          const isMail = item.href.startsWith("mailto:");
          return (
            <a
              key={item.id}
              href={item.href}
              target={isMail ? undefined : "_blank"}
              rel={isMail ? undefined : "noopener noreferrer"}
              aria-label={item.ariaLabel}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-royal transition-all duration-150 hover:-translate-y-0.5 hover:bg-accent-tint hover:text-royal-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
            >
              <SocialGlyph id={item.id} />
            </a>
          );
        })}
      </div>
    </MotionReveal>
  );
}

