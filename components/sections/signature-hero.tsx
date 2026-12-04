"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, ImageIcon, Mail } from "lucide-react";
import {
  HERO_CONTENT,
  RESUME_CONFIG,
  SIGNATURE_HERO_CONTENT,
  SOCIAL_LINKS,
  type SocialLinkItem,
} from "@/data/site";
import { EASE_STANDARD } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { CMMonogram } from "@/components/shared/cm-monogram";
import { Container } from "@/components/shared/container";
import { ButtonLink } from "@/components/ui/button";

function GitHubGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-[18px] w-[18px]", className)}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-[18px] w-[18px]", className)}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function SocialGlyph({ id }: { id: SocialLinkItem["id"] }) {
  switch (id) {
    case "github":
      return <GitHubGlyph />;
    case "linkedin":
      return <LinkedInGlyph />;
    case "email":
      return <Mail className="h-[18px] w-[18px]" strokeWidth={1.85} aria-hidden="true" />;
  }
}

interface FloatingLabelProps {
  text: string;
  className?: string;
  floatOffset?: number;
  duration?: number;
  delay?: number;
}

function FloatingIdentityPill({
  text,
  className,
  floatOffset = 5,
  duration = 5.5,
  delay = 0,
}: FloatingLabelProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={
        prefersReducedMotion
          ? { opacity: 1 }
          : {
              opacity: 1,
              y: [0, -floatOffset, 0],
            }
      }
      transition={
        prefersReducedMotion
          ? undefined
          : {
              opacity: { duration: 0.45, delay, ease: EASE_STANDARD },
              y: {
                duration,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
                delay: delay + 0.3,
              },
            }
      }
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border/90 bg-white/95 px-3.5 py-1.5 text-[12px] font-medium text-navy shadow-[0_8px_22px_-10px_rgba(15,23,42,0.14)] backdrop-blur-xs",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 shrink-0 rounded-full bg-royal"
      />
      <span className="whitespace-nowrap">{text}</span>
    </motion.div>
  );
}

/**
 * SECTION 01 — Signature Hero
 * Editorial CHARANJEET / Portrait / MVN composition with rotating descriptor,
 * floating identity labels, headline, CTAs, and social links.
 */
export function SignatureHero() {
  const prefersReducedMotion = useReducedMotion();
  const hasPortrait = Boolean(HERO_CONTENT.portrait.src);
  const [roleIndex, setRoleIndex] = React.useState(0);

  React.useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setRoleIndex(
        (prev) => (prev + 1) % SIGNATURE_HERO_CONTENT.rotatingDescriptors.length
      );
    }, 3000);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  const activeDescriptor =
    SIGNATURE_HERO_CONTENT.rotatingDescriptors[roleIndex] ??
    SIGNATURE_HERO_CONTENT.rotatingDescriptors[0];

  return (
    <section
      id="home"
      aria-label="Charanjeet MVN Signature Hero"
      className="relative flex min-h-[calc(100svh-72px)] scroll-mt-24 flex-col justify-center overflow-x-clip bg-[#FAFBFD] pt-6 pb-12 sm:pt-8 sm:pb-16"
    >
      {/* Subtle Technical Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#E2E8F0_1px,transparent_1px),linear-gradient(to_bottom,#E2E8F0_1px,transparent_1px)] bg-[size:48px_48px] opacity-[0.3] [mask-image:radial-gradient(ellipse_78%_70%_at_50%_45%,#000_35%,transparent_100%)]"
      />

      {/* Soft-Blue Ambient Aura Behind Centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[38%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(219,234,254,0.78)_0%,_rgba(239,246,255,0.42)_48%,_transparent_75%)] blur-2xl sm:h-[540px] sm:w-[540px]"
      />

      {/* Restrained CM Signature Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 opacity-[0.035] select-none"
      >
        <CMMonogram
          tone="brand"
          className="h-[280px] w-[280px] sm:h-[360px] sm:w-[360px]"
        />
      </div>

      <Container size="wide" className="relative z-10">
        {/* Top Rotating Descriptor Pill */}
        <div className="mb-4 flex justify-center sm:mb-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-border-blue bg-white/95 px-4 py-1.5 shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-royal" aria-hidden="true" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-secondary">
              Role
            </span>
            <span aria-hidden="true" className="text-border-strong">
              /
            </span>
            <div className="relative h-4 min-w-[165px] overflow-hidden text-left">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeDescriptor}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 6 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion ? undefined : { opacity: 0, y: -6 }
                  }
                  transition={{ duration: 0.25, ease: EASE_STANDARD }}
                  className="block font-mono text-[11.5px] font-semibold text-royal leading-4"
                >
                  {activeDescriptor}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Main Editorial Stage */}
        <div className="relative mx-auto max-w-[1260px] md:py-10 lg:py-12">
          {/* Desktop & Tablet Quadrant Floating Identity Labels */}
          <div className="hidden md:block">
            <FloatingIdentityPill
              text={SIGNATURE_HERO_CONTENT.floatingLabels.upperLeft}
              className="absolute left-2 top-0 z-30 lg:left-6 lg:top-2"
              floatOffset={5}
              duration={5.2}
              delay={0.1}
            />
            <FloatingIdentityPill
              text={SIGNATURE_HERO_CONTENT.floatingLabels.upperRight}
              className="absolute right-2 top-0 z-30 lg:right-6 lg:top-2"
              floatOffset={4}
              duration={6.0}
              delay={0.2}
            />
            <FloatingIdentityPill
              text={SIGNATURE_HERO_CONTENT.floatingLabels.lowerLeft}
              className="absolute left-2 bottom-0 z-30 lg:left-6 lg:bottom-2"
              floatOffset={4}
              duration={5.8}
              delay={0.25}
            />
            <FloatingIdentityPill
              text={SIGNATURE_HERO_CONTENT.floatingLabels.lowerRight}
              className="absolute right-2 bottom-0 z-30 lg:right-6 lg:bottom-2"
              floatOffset={5}
              duration={5.4}
              delay={0.15}
            />
          </div>

          {/* Three-Part Typography + Central Portrait Composition */}
          <div className="grid grid-cols-1 items-center md:grid-cols-12">
            {/* LEFT: Oversized CHARANJEET */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: EASE_STANDARD }}
              className="order-1 z-10 text-center md:col-span-5 md:-mr-3 md:text-right lg:-mr-4"
            >
              <div className="mb-3 hidden items-center gap-2 md:inline-flex">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-royal">
                  Portfolio V2
                </span>
                <span className="h-[2px] w-8 rounded-full bg-royal" />
              </div>

              <h1 className="text-[44px] font-extrabold uppercase tracking-[-0.045em] text-navy leading-[0.88] select-none sm:text-[56px] md:text-[42px] lg:text-[58px] xl:text-[78px]">
                {SIGNATURE_HERO_CONTENT.leftName}
                <span className="text-royal">.</span>
              </h1>
            </motion.div>

            {/* RIGHT (2nd on Mobile, 3rd on Tablet/Desktop): Oversized MVN */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: EASE_STANDARD }}
              className="order-2 z-10 mt-1.5 text-center md:order-3 md:col-span-3 md:mt-0 md:-ml-3 md:text-left lg:-ml-4"
            >
              <p
                aria-label="MVN"
                className="text-[48px] font-extrabold uppercase tracking-[-0.045em] text-royal leading-[0.86] sm:text-[60px] md:text-[54px] lg:text-[76px] xl:text-[102px]"
              >
                {SIGNATURE_HERO_CONTENT.rightName}
              </p>
              <span className="mt-2 hidden items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-secondary md:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-royal" />
                <span>CM Signature</span>
              </span>
            </motion.div>

            {/* CENTRE (3rd on Mobile, 2nd on Tablet/Desktop): Portrait Centerpiece */}
            <motion.div
              initial={
                prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 10 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.04, ease: EASE_STANDARD }}
              className="order-3 z-20 mx-auto my-7 flex justify-center md:order-2 md:col-span-4 md:my-0"
            >
              <div className="relative aspect-[3/4] w-[245px] sm:w-[275px] md:w-[215px] lg:w-[275px] xl:w-[315px]">
                {/* Abstract Blue Geometric Backdrop */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 -rotate-3 rounded-[30px] border border-border-blue/80 bg-gradient-to-br from-[#DBEAFE]/85 via-[#EFF6FF] to-[#F4F7FC]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[26px] border border-sky-ring/70"
                />

                {/* Main Vertical Rounded-Rectangular Portrait Frame */}
                <div className="relative z-10 h-full w-full overflow-hidden rounded-[24px] border-[4px] border-white bg-[#F4F7FC] shadow-[0_24px_60px_-15px_rgba(15,23,42,0.18)]">
                  {hasPortrait && HERO_CONTENT.portrait.src ? (
                    <Image
                      src={HERO_CONTENT.portrait.src}
                      alt={HERO_CONTENT.portrait.alt}
                      fill
                      priority
                      sizes="(max-width: 768px) 275px, (max-width: 1024px) 215px, 315px"
                      className="object-cover object-[50%_14%] transition-transform duration-500 ease-out hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_top,_#FFFFFF_0%,_#EFF6FF_65%,_#DBEAFE_100%)] px-6 text-center">
                      <div className="mb-3.5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-border-blue bg-white text-royal shadow-2xs">
                        <ImageIcon
                          className="h-5 w-5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </div>
                      <p className="text-sm font-bold tracking-tight text-navy">
                        Portrait Photograph Slot
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-secondary">
                        Place your portrait in{" "}
                        <code className="rounded bg-white/90 px-1.5 py-0.5 font-mono text-[11px] text-royal">
                          public/images/
                        </code>{" "}
                        and set{" "}
                        <code className="font-mono text-[11px] text-navy">
                          portrait.src
                        </code>
                        .
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Mobile Identity Labels Grid */}
          <div className="mt-1 flex flex-wrap items-center justify-center gap-2 md:hidden">
            <FloatingIdentityPill
              text={SIGNATURE_HERO_CONTENT.floatingLabels.upperLeft}
              floatOffset={0}
            />
            <FloatingIdentityPill
              text={SIGNATURE_HERO_CONTENT.floatingLabels.upperRight}
              floatOffset={0}
            />
            <FloatingIdentityPill
              text={SIGNATURE_HERO_CONTENT.floatingLabels.lowerLeft}
              floatOffset={0}
            />
            <FloatingIdentityPill
              text={SIGNATURE_HERO_CONTENT.floatingLabels.lowerRight}
              floatOffset={0}
            />
          </div>
        </div>

        {/* Headline + Supporting Introduction + CTAs + Social Links */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.14, ease: EASE_STANDARD }}
          className="mx-auto mt-6 max-w-2xl space-y-4 text-center sm:mt-7"
        >
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.55, delay: 0.18, ease: EASE_STANDARD }}
            className="mx-auto h-[2px] w-16 origin-center rounded-full bg-royal"
          />

          <p className="text-xl font-bold tracking-[-0.02em] text-navy sm:text-2xl">
            {SIGNATURE_HERO_CONTENT.headlineLead}{" "}
            <span className="text-royal">
              {SIGNATURE_HERO_CONTENT.headlineAccent}
            </span>
          </p>

          <p className="text-[15px] leading-[1.7] text-body sm:text-[16px]">
            {SIGNATURE_HERO_CONTENT.statement}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <ButtonLink
              href={SIGNATURE_HERO_CONTENT.primaryCta.href}
              variant="primary"
              size="md"
              className="px-6"
            >
              <span>{SIGNATURE_HERO_CONTENT.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>

            {RESUME_CONFIG.href && (
              <ButtonLink
                href={RESUME_CONFIG.href}
                download={RESUME_CONFIG.downloadFilename}
                variant="secondary"
                size="md"
                className="px-5"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{RESUME_CONFIG.downloadLabel}</span>
              </ButtonLink>
            )}

            <ButtonLink
              href={SIGNATURE_HERO_CONTENT.secondaryCta.href}
              variant="ghost"
              size="md"
              className="border border-border bg-white/85 px-5 hover:border-sky-ring"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{SIGNATURE_HERO_CONTENT.secondaryCta.label}</span>
            </ButtonLink>
          </div>

          <div
            aria-label="Social links"
            className="flex items-center justify-center gap-2 pt-1"
          >
            {SOCIAL_LINKS.map((item) => {
              const isEmail = item.href.startsWith("mailto:");
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target={isEmail ? undefined : "_blank"}
                  rel={isEmail ? undefined : "noopener noreferrer"}
                  aria-label={item.ariaLabel}
                  title={item.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-royal transition-all duration-150 ease-out hover:-translate-y-0.5 hover:bg-accent-tint hover:text-royal-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
                >
                  <SocialGlyph id={item.id} />
                </a>
              );
            })}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
