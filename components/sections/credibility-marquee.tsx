import { CREDIBILITY_MARQUEE_ITEMS } from "@/data/site";

function MarqueeStar() {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="currentColor"
      className="h-2.5 w-2.5 shrink-0 text-[#3B82F6]"
      aria-hidden="true"
    >
      <path d="M6 0L7.45 4.55L12 6L7.45 7.45L6 12L4.55 7.45L0 6L4.55 4.55L6 0Z" />
    </svg>
  );
}

function MarqueeSequence({ duplicateKey }: { duplicateKey: string }) {
  return (
    <>
      {CREDIBILITY_MARQUEE_ITEMS.map((item) => (
        <div
          key={`${duplicateKey}-${item}`}
          className="inline-flex shrink-0 items-center gap-8 whitespace-nowrap"
        >
          <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-white sm:text-[13px]">
            {item}
          </span>
          <MarqueeStar />
        </div>
      ))}
    </>
  );
}

/**
 * SECTION 04 — Dark Navy Achievement Marquee
 * Full-width deep-navy (#0F172A) strip with moving white typography,
 * electric-blue separators, hover pause, and reduced-motion accessibility.
 */
export function CredibilityMarquee() {
  return (
    <section
      aria-label="Verified achievements marquee"
      className="relative overflow-hidden border-y border-slate-800 bg-[#0F172A] py-3.5 sm:py-4"
    >
      {/* Subtle dark-navy edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#0F172A] to-transparent sm:w-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#0F172A] to-transparent sm:w-20"
      />

      {/* Continuous Animated Track */}
      <div className="flex w-max items-center animate-marquee motion-reduce:hidden">
        <div className="flex shrink-0 items-center gap-8 pr-8">
          <MarqueeSequence duplicateKey="a1" />
          <MarqueeSequence duplicateKey="a2" />
        </div>
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-8 pr-8"
        >
          <MarqueeSequence duplicateKey="b1" />
          <MarqueeSequence duplicateKey="b2" />
        </div>
      </div>

      {/* Static Accessible Layout when prefers-reduced-motion is enabled */}
      <div className="hidden flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 motion-reduce:flex">
        {CREDIBILITY_MARQUEE_ITEMS.map((item, idx) => (
          <div key={item} className="inline-flex items-center gap-4">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-white">
              {item}
            </span>
            {idx < CREDIBILITY_MARQUEE_ITEMS.length - 1 && <MarqueeStar />}
          </div>
        ))}
      </div>
    </section>
  );
}
