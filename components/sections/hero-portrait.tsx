"use client";

import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { HERO_CONTENT } from "@/data/site";
import { cn } from "@/lib/utils";
import { MotionReveal } from "@/components/shared/motion-reveal";

/**
 * Center hero portrait stage reproducing the approved tilted soft-blue abstract
 * geometric backdrop and clean cutout portrait framing.
 */
export function HeroPortrait({ className }: { className?: string }) {
  const hasPortrait = Boolean(HERO_CONTENT.portrait.src);

  return (
    <MotionReveal
      delay={0.06}
      className={cn(
        "relative mx-auto flex w-full max-w-[340px] items-end justify-center sm:max-w-[380px] lg:max-w-none",
        className
      )}
    >
      <div className="relative flex aspect-[4/4.35] w-full items-end justify-center">
        {/* Soft Blue Tilted Abstract Geometric Backdrop */}
        <div
          aria-hidden="true"
          className="absolute inset-x-4 top-8 bottom-3 -rotate-6 rounded-[40px] bg-gradient-to-br from-[#DBEAFE]/80 via-[#EFF6FF] to-[#DBEAFE]/55"
        />
        <div
          aria-hidden="true"
          className="absolute right-3 top-14 h-36 w-36 rounded-full bg-[#BFDBFE]/35 blur-2xl"
        />

        {hasPortrait && HERO_CONTENT.portrait.src ? (
          <div className="relative z-10 h-full w-full overflow-hidden">
            <Image
              src={HERO_CONTENT.portrait.src}
              alt={HERO_CONTENT.portrait.alt}
              fill
              priority
              sizes="(max-width: 768px) 340px, (max-width: 1024px) 380px, 420px"
              className="object-contain object-bottom drop-shadow-[0_18px_28px_rgba(15,23,42,0.12)]"
            />
          </div>
        ) : (
          /* Clean architectural container awaiting user's actual portrait photograph */
          <div className="relative z-10 flex h-[92%] w-[84%] flex-col items-center justify-center rounded-t-[36px] rounded-b-2xl border border-dashed border-sky-ring bg-white/80 px-6 text-center shadow-(--shadow-card) backdrop-blur-xs">
            <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-border-blue bg-accent-tint text-royal">
              <ImageIcon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <p className="text-sm font-semibold text-navy">
              Portrait Photograph Slot
            </p>
            <p className="mt-1.5 max-w-[210px] text-xs leading-relaxed text-secondary">
              Add your studio cutout or portrait to{" "}
              <code className="rounded bg-soft-blue px-1.5 py-0.5 font-mono text-[11px] text-royal">
                public/images/
              </code>{" "}
              and set <code className="font-mono text-[11px] text-navy">portrait.src</code>.
            </p>
          </div>
        )}
      </div>
    </MotionReveal>
  );
}

