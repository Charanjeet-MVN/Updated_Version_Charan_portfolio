import { SiteFooter } from "@/components/layout/site-footer";
import { FloatingNavDock } from "@/components/navigation/floating-nav-dock";
import { SiteHeader } from "@/components/navigation/site-header";
import { AboutSection } from "@/components/sections/about-section";
import { AchievementsSection } from "@/components/sections/achievements-section";
import { CapabilitiesSection } from "@/components/sections/capabilities-section";
import { ContactSection } from "@/components/sections/contact-section";
import { CredibilityMarquee } from "@/components/sections/credibility-marquee";
import { ExperienceSection } from "@/components/sections/experience-section";
import { FaqSection } from "@/components/sections/faq-section";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { SignatureHero } from "@/components/sections/signature-hero";
import { TestimonialsSection } from "@/components/sections/testimonials-section";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader activePath="/" />
      <main className="flex-1">
        {/* Signature Hero & Royal-Blue Credential Marquee */}
        <SignatureHero />
        <CredibilityMarquee />

        {/* 1. About */}
        <AboutSection />

        {/* 2. Skills (Engineering Capabilities) */}
        <CapabilitiesSection />

        {/* 3. Projects */}
        <FeaturedProjects />

        {/* 4. Experience */}
        <ExperienceSection />

        {/* 5. Certifications & Recognition */}
        <AchievementsSection />

        {/* Supporting Closing Bands */}
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter dockSpacer />
      <FloatingNavDock activePath="/" />
    </div>
  );
}
