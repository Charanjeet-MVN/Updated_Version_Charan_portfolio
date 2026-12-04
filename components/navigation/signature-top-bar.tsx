import { Download } from "lucide-react";
import { RESUME_CONFIG } from "@/data/site";
import { BrandLogo } from "@/components/shared/brand-logo";
import { Container } from "@/components/shared/container";
import { Button, ButtonLink } from "@/components/ui/button";

/**
 * Minimal, transparent-looking top header for the CM Signature Hero experience:
 * left CM monogram + Charanjeet MVN wordmark, right Resume download action.
 */
export function SignatureTopBar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/50 bg-white/80 backdrop-blur-md">
      <Container size="wide" className="flex h-16 items-center justify-between gap-4">
        <BrandLogo size="md" />

        {RESUME_CONFIG.href ? (
          <ButtonLink
            href={RESUME_CONFIG.href}
            download
            variant="outline-pill"
            size="sm"
            className="h-9 px-4.5 text-[13px]"
          >
            <span>{RESUME_CONFIG.label}</span>
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
          </ButtonLink>
        ) : (
          <Button
            variant="outline-pill"
            size="sm"
            className="h-9 px-4.5 text-[13px] cursor-default"
            aria-disabled="true"
            title="Add your resume PDF to enable download"
          >
            <span>{RESUME_CONFIG.label}</span>
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        )}
      </Container>
    </header>
  );
}

