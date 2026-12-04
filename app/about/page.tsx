import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/navigation/site-header";
import { AboutSection } from "@/components/sections/about/about-section";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Charanjeet MVN — B.Tech CSE (AI & ML) undergraduate at SRM Institute of Science and Technology focusing on AI/ML Engineering, Voice Intelligence, and Applied AI.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader activePath="/about" />
      <main className="flex-1">
        <AboutSection />
      </main>
      <SiteFooter />
    </div>
  );
}
