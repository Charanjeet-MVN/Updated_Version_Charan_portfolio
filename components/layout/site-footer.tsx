import { SITE_IDENTITY } from "@/data/site";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/shared/brand-logo";
import { Container } from "@/components/shared/container";

export interface SiteFooterProps {
  dockSpacer?: boolean;
}

/**
 * Refined editorial footer with subtle large-scale typographic CHARANJEET MVN watermark.
 */
export function SiteFooter({ dockSpacer = true }: SiteFooterProps) {
  return (
    <footer
      className={cn(
        "relative overflow-hidden border-t border-border bg-[#FAFBFD] pt-10 pb-8",
        dockSpacer && "pb-[calc(6.25rem+env(safe-area-inset-bottom))]"
      )}
    >
      <Container className="relative z-10 space-y-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <BrandLogo size="sm" subtitle={SITE_IDENTITY.positioning} href="/#home" />

          <p className="text-xs text-secondary">
            &copy; {new Date().getFullYear()} {SITE_IDENTITY.name}. Built with
            Next.js, TypeScript &amp; Tailwind CSS.
          </p>
        </div>

        {/* Large Subtle Typographic Watermark */}
        <div
          aria-hidden="true"
          className="select-none border-t border-border/60 pt-4 text-center"
        >
          <p className="text-[clamp(2.25rem,8vw,6.25rem)] font-extrabold uppercase tracking-[-0.045em] leading-[0.9] text-navy/[0.045]">
            {SITE_IDENTITY.name}
          </p>
        </div>
      </Container>
    </footer>
  );
}
