import Link from "next/link";
import { SITE_IDENTITY } from "@/data/site";
import { cn } from "@/lib/utils";
import { CMMonogram, type MonogramSize } from "./cm-monogram";

export interface BrandLogoProps {
  href?: string;
  size?: MonogramSize;
  showText?: boolean;
  subtitle?: string;
  className?: string;
}

/**
 * Primary brand lockup pairing the royal-blue CM monogram with Charanjeet MVN wordmark.
 */
export function BrandLogo({
  href = "/",
  size = "md",
  showText = true,
  subtitle,
  className,
}: BrandLogoProps) {
  const content = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <CMMonogram size={size} tone="brand" />
      {showText && (
        <span className="flex flex-col">
          <span className="text-[17px] font-bold tracking-tight text-navy leading-none">
            {SITE_IDENTITY.name}
          </span>
          {subtitle && (
            <span className="mt-1 text-xs font-medium text-secondary leading-none">
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );

  if (!href) {
    return content;
  }

  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal"
      aria-label={`${SITE_IDENTITY.name} home`}
    >
      {content}
    </Link>
  );
}

