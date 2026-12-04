"use client";

import * as React from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import {
  HERO_CONTENT,
  SIGNATURE_HERO_CONTENT,
  SOCIAL_LINKS,
  type SocialLinkItem,
} from "@/data/site";
import { EASE_STANDARD } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/container";
import { Magnetic } from "@/components/shared/magnetic";
import { ButtonLink } from "@/components/ui/button";
import { RotatingTechStamp } from "./rotating-tech-stamp";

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
      return (
        <Mail className="h-[18px] w-[18px]" strokeWidth={1.85} aria-hidden="true" />
      );
  }
}

interface HeroBadgePillProps {
  text: string;
  tone?: "blue" | "emerald";
  className?: string;
  delay?: number;
}

function HeroBadgePill({
  text,
  tone = "blue",
  className,
  delay = 0,
}: HeroBadgePillProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        prefersReducedMotion
          ? undefined
          : { duration: 0.45, delay, ease: EASE_STANDARD }
      }
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border/90 bg-white/95 px-3.5 py-1.5 text-[12px] font-medium text-navy shadow-[0_8px_24px_-12px_rgba(15,23,42,0.16)] backdrop-blur-sm",
        className
      )}
    >
      {tone === "emerald" ? (
        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-70 motion-safe:animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="h-2 w-2 shrink-0 rounded-full bg-royal"
        />
      )}
      <span className="whitespace-nowrap">{text}</span>
    </motion.div>
  );
}

/**
 * Dimensional MVN Signature Wordmark:
 * Solid electric-blue typography with controlled multi-step 3D extrusion,
 * soft ambient shadow, and technical identity caption.
 */
function MvnSignatureMark({
  text,
  sizeClassName,
  align = "right",
}: {
  text: string;
  sizeClassName: string;
  align?: "right" | "center";
}) {
  return (
    <div
      className={cn(
        "relative inline-flex flex-col select-none",
        align === "right" ? "items-end text-right" : "items-center text-center"
      )}
    >
      {/* Solid Crisp Electric-Blue Wordmark with Controlled 3D Dimensional Extrusion */}
      <span
        className={cn(
          "relative block font-black uppercase tracking-[-0.06em] leading-[0.8] text-royal [text-shadow:0_1px_0_#1D4ED8,0_2px_0_#1D4ED8,0_3px_0_#1E40AF,0_4px_0_#1E3A8A,0_14px_26px_rgba(37,99,235,0.22),0_26px_44px_rgba(15,23,42,0.1)]",
          sizeClassName
        )}
      >
        {text}
      </span>

      {/* Precision Accent Rule + Technical Identity Caption */}
      <div
        className={cn(
          "mt-3.5 flex flex-col gap-1.5",
          align === "right" ? "items-end" : "items-center"
        )}
      >
        <div aria-hidden="true" className="flex items-center gap-2">
          <span className="h-[2px] w-14 rounded-full bg-gradient-to-r from-royal/15 via-royal to-royal" />
          <span className="h-1.5 w-1.5 rounded-full bg-royal" />
        </div>
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.17em] text-navy/70 xl:text-[10.5px]">
          CHARANJEET M.V.N. <span className="text-royal">/</span> INTELLIGENT
          SYSTEMS ENGINEERING
        </p>
      </div>
    </div>
  );
}

/**
 * Final Editorial 3D Hero Stage:
 * - Hierarchy: Foreground Portrait Cutout -> CHARANJEET. Background -> Prominent Layered MVN Signature -> Intro & CTAs
 * - Restrained spring-driven pointer depth parallax across typography, MVN signature, and portrait
 * - Clean atmospheric white/electric-blue lighting and fine technical grid background
 */
export function SignatureHero() {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = React.useRef<HTMLElement>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { stiffness: 110, damping: 24, mass: 0.8 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  // Restrained layered depth separation across background, portrait, and MVN signature
  const bgTextX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const bgTextY = useTransform(smoothY, [-0.5, 0.5], [7, -7]);

  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-9, 9]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-4, 4]);
  const portraitRotateY = useTransform(smoothX, [-0.5, 0.5], [-3, 3]);
  const portraitRotateX = useTransform(smoothY, [-0.5, 0.5], [2.2, -2.2]);

  const mvnX = useTransform(smoothX, [-0.5, 0.5], [-13, 13]);
  const mvnY = useTransform(smoothY, [-0.5, 0.5], [-7, 7]);
  const mvnRotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const mvnRotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== "mouse" || !stageRef.current) {
      return;
    }
    const rect = stageRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      ref={stageRef}
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Charanjeet MVN Hero"
      className="relative scroll-mt-24 overflow-hidden bg-white pt-4 lg:pt-6"
    >
      <Container
        size="wide"
        className="relative z-10 flex flex-col justify-between lg:min-h-[max(580px,calc(100svh-126px))]"
      >
        {/* ================= DESKTOP (lg+) EDITORIAL 3D STAGE ================= */}
        <div className="relative hidden lg:flex lg:flex-1 lg:flex-col lg:justify-between">
          {/* Upper Row: Role Identity Badge (Left) + Rotating Exploration Stamp (Right) */}
          <div className="relative z-30 flex items-start justify-between pt-2">
            <HeroBadgePill
              text={SIGNATURE_HERO_CONTENT.floatingLabels.roleBadge}
              tone="blue"
              delay={0.22}
            />

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.24, ease: EASE_STANDARD }}
              className="mr-4 xl:mr-10"
            >
              <RotatingTechStamp href={SIGNATURE_HERO_CONTENT.primaryCta.href} />
            </motion.div>
          </div>

          {/* Layer 1: Oversized CHARANJEET. Background Name Typography */}
          <motion.div
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { x: bgTextX, y: bgTextY }}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0, ease: EASE_STANDARD }}
            className="pointer-events-none absolute inset-x-0 top-[28%] z-10 flex -translate-y-1/2 select-none justify-center xl:top-[29%]"
          >
            <p className="w-full text-center text-[clamp(5.2rem,10.5vw,9.65rem)] font-black uppercase tracking-[-0.055em] leading-[0.82] text-navy drop-shadow-[0_12px_28px_rgba(15,23,42,0.06)]">
              {SIGNATURE_HERO_CONTENT.leftName}
              <span className="text-royal">.</span>
            </p>
          </motion.div>

          {/* Accessible Document Heading */}
          <h1 className="sr-only">
            {SIGNATURE_HERO_CONTENT.leftName} {SIGNATURE_HERO_CONTENT.rightName} —{" "}
            {SIGNATURE_HERO_CONTENT.headlineLead}{" "}
            {SIGNATURE_HERO_CONTENT.headlineAccent}
          </h1>

          {/* Mid-Left Availability Pill (Clean clearance left of shoulder) */}
          <div className="pointer-events-none absolute left-[10%] top-[43%] z-30 xl:left-[13%] xl:top-[44%]">
            <HeroBadgePill
              text={SIGNATURE_HERO_CONTENT.floatingLabels.availabilityBadge}
              tone="emerald"
              className="pointer-events-auto"
              delay={0.28}
            />
          </div>

          {/* Layer 2: Dominant Foreground Cutout Portrait Flush to Bottom Marquee */}
          <div
            style={prefersReducedMotion ? undefined : { perspective: 1100 }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center"
          >
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      x: portraitX,
                      y: portraitY,
                      rotateX: portraitRotateX,
                      rotateY: portraitRotateY,
                      transformStyle: "preserve-3d",
                    }
              }
              initial={
                prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_STANDARD }}
              className="relative translate-y-1 aspect-[1326/1600] w-[355px] xl:w-[435px] 2xl:w-[475px]"
            >
              {HERO_CONTENT.portrait.src && (
                <Image
                  src={HERO_CONTENT.portrait.src}
                  alt={HERO_CONTENT.portrait.alt}
                  fill
                  priority
                  sizes="(max-width: 1280px) 355px, (max-width: 1536px) 435px, 475px"
                  className="object-contain object-bottom drop-shadow-[0_10px_18px_rgba(15,23,42,0.07)]"
                />
              )}
            </motion.div>
          </div>

          {/* Bottom Band: Left Editorial Information Panel + Right Dominant MVN Signature */}
          <div className="relative z-30 mt-auto flex items-end justify-between pb-8 xl:pb-10">
            {/* Left Information Panel */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: EASE_STANDARD }}
              className="max-w-[275px] space-y-3 xl:max-w-[355px]"
            >
              {/* Academic Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-border-blue bg-accent-tint/90 px-3 py-1 text-[11.5px] font-semibold text-royal">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-royal"
                />
                <span>{SIGNATURE_HERO_CONTENT.floatingLabels.academicBadge}</span>
              </div>

              <div className="space-y-1.5">
                <p className="text-[19px] font-bold tracking-[-0.025em] leading-[1.2] text-navy xl:text-[22px]">
                  {SIGNATURE_HERO_CONTENT.headlineLead}{" "}
                  <span className="text-royal">
                    {SIGNATURE_HERO_CONTENT.headlineAccent}
                  </span>
                </p>
                <p className="text-[13.5px] leading-[1.6] text-body xl:text-[14px]">
                  {SIGNATURE_HERO_CONTENT.statement}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                <Magnetic>
                  <ButtonLink
                    href={SIGNATURE_HERO_CONTENT.primaryCta.href}
                    variant="primary"
                    size="sm"
                    className="group h-10 px-5 text-[13.5px] shadow-[0_12px_26px_-10px_rgba(37,99,235,0.52)]"
                  >
                    <span>{SIGNATURE_HERO_CONTENT.primaryCta.label}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </ButtonLink>
                </Magnetic>

                <ButtonLink
                  href={SIGNATURE_HERO_CONTENT.secondaryCta.href}
                  variant="ghost"
                  size="sm"
                  className="h-10 border border-border bg-white/95 px-4 text-[13.5px] transition-all duration-150 hover:border-sky-ring hover:bg-accent-tint/40"
                >
                  <span>{SIGNATURE_HERO_CONTENT.secondaryCta.label}</span>
                </ButtonLink>

                <div
                  aria-label="Social links"
                  className="flex items-center gap-0.5 pl-0.5"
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
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-royal transition-all duration-150 ease-out hover:-translate-y-0.5 hover:scale-105 hover:bg-accent-tint hover:text-royal-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
                      >
                        <SocialGlyph id={item.id} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* Right Dominant MVN Signature with Subtle 3D Perspective & Pointer Depth */}
            <div
              style={prefersReducedMotion ? undefined : { perspective: 950 }}
              className="pointer-events-none pb-1 text-right"
            >
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : {
                        x: mvnX,
                        y: mvnY,
                        rotateX: mvnRotateX,
                        rotateY: mvnRotateY,
                        transformStyle: "preserve-3d",
                      }
                }
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.96 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2, ease: EASE_STANDARD }}
              >
                <MvnSignatureMark
                  text={SIGNATURE_HERO_CONTENT.rightName}
                  sizeClassName="text-[5.25rem] xl:text-[7.35rem] 2xl:text-[8.95rem]"
                  align="right"
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* ================= TABLET & MOBILE (< lg) EDITORIAL STACK ================= */}
        <div className="flex flex-col items-center gap-5 pb-8 pt-1 lg:hidden">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <HeroBadgePill
              text={SIGNATURE_HERO_CONTENT.floatingLabels.roleBadge}
              tone="blue"
            />
            <HeroBadgePill
              text={SIGNATURE_HERO_CONTENT.floatingLabels.availabilityBadge}
              tone="emerald"
            />
          </div>

          <div className="relative flex w-full flex-col items-center">
            <div className="flex flex-col items-center text-center">
              <p className="text-[clamp(2.65rem,11vw,4.6rem)] font-black uppercase tracking-[-0.055em] leading-[0.84] text-navy">
                {SIGNATURE_HERO_CONTENT.leftName}
                <span className="text-royal">.</span>
              </p>
              <div className="mt-2.5">
                <MvnSignatureMark
                  text={SIGNATURE_HERO_CONTENT.rightName}
                  sizeClassName="text-[clamp(3.6rem,14vw,5.6rem)]"
                  align="center"
                />
              </div>
            </div>

            <div className="relative mt-2 aspect-[1326/1600] w-[265px] sm:w-[320px]">
              {HERO_CONTENT.portrait.src && (
                <Image
                  src={HERO_CONTENT.portrait.src}
                  alt={HERO_CONTENT.portrait.alt}
                  fill
                  priority
                  sizes="(max-width: 640px) 265px, 320px"
                  className="object-contain object-bottom drop-shadow-[0_10px_18px_rgba(15,23,42,0.07)]"
                />
              )}
            </div>
          </div>

          <div className="w-full max-w-xl space-y-3 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border-blue bg-accent-tint/90 px-3 py-1 text-[11.5px] font-semibold text-royal">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-royal"
              />
              <span>{SIGNATURE_HERO_CONTENT.floatingLabels.academicBadge}</span>
            </div>

            <p className="text-xl font-bold tracking-[-0.02em] text-navy sm:text-2xl">
              {SIGNATURE_HERO_CONTENT.headlineLead}{" "}
              <span className="text-royal">
                {SIGNATURE_HERO_CONTENT.headlineAccent}
              </span>
            </p>

            <p className="text-[14.5px] leading-[1.65] text-body">
              {SIGNATURE_HERO_CONTENT.statement}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <Magnetic>
                <ButtonLink
                  href={SIGNATURE_HERO_CONTENT.primaryCta.href}
                  variant="primary"
                  size="sm"
                  className="group h-10 px-5 text-sm shadow-[0_12px_24px_-10px_rgba(37,99,235,0.5)]"
                >
                  <span>{SIGNATURE_HERO_CONTENT.primaryCta.label}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </ButtonLink>
              </Magnetic>

              <ButtonLink
                href={SIGNATURE_HERO_CONTENT.secondaryCta.href}
                variant="ghost"
                size="sm"
                className="h-10 border border-border bg-white px-4 text-sm hover:border-sky-ring"
              >
                <span>{SIGNATURE_HERO_CONTENT.secondaryCta.label}</span>
              </ButtonLink>

              <div aria-label="Social links" className="flex items-center gap-1">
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
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-royal transition-all duration-150 hover:-translate-y-0.5 hover:scale-105 hover:bg-accent-tint hover:text-royal-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
                    >
                      <SocialGlyph id={item.id} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
