import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/navigation/site-header";
import { FoundationPreview } from "@/components/sections/foundation-preview";

export default function DesignSystemPreviewPage() {
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader activePath="/design-system" />
      <div className="flex-1">
        <FoundationPreview />
      </div>
      <SiteFooter />
    </div>
  );
}

