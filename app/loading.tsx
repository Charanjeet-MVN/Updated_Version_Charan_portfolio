import { SITE_IDENTITY } from "@/data/site";
import { CMMonogram } from "@/components/shared/cm-monogram";

/**
 * Branded Next.js App Router loading screen featuring the electric-blue CM monogram.
 */
export default function Loading() {
  return (
    <div
      role="status"
      aria-label={`Loading ${SITE_IDENTITY.name}`}
      className="flex min-h-screen flex-col items-center justify-center bg-[#FAFBFD] px-4"
    >
      <div className="relative flex flex-col items-center gap-4">
        {/* Soft blue ambient halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,_rgba(37,99,235,0.16)_0%,_transparent_70%)] blur-xl motion-safe:animate-pulse"
        />

        <CMMonogram size="xl" tone="tile" className="relative z-10" />

        <div className="relative z-10 flex flex-col items-center gap-1 text-center">
          <p className="text-sm font-bold tracking-tight text-navy">
            {SITE_IDENTITY.name}
          </p>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-royal">
            Loading
          </p>
        </div>
      </div>
    </div>
  );
}

