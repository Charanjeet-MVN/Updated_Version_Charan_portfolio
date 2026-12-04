import { Container } from "@/components/shared/container";
import { CapabilityList } from "./capability-list";
import { HeroActions, HeroIntroduction } from "./hero-introduction";
import { HeroPortrait } from "./hero-portrait";

/**
 * Approved three-part Hero Section reproducing the exact layout balance:
 * - Desktop: Left (Intro + Actions), Center (Portrait), Right (Capabilities)
 * - Mobile: 1. Introduction, 2. Photograph, 3. Capabilities, 4. Actions & Socials
 */
export function HeroSection() {
  return (
    <section
      aria-label="Introduction"
      className="relative overflow-x-clip bg-white"
    >
      {/* Subtle soft-blue curved bottom wash matching the approved reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 overflow-hidden sm:h-56"
      >
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M0,120 C320,190 620,40 980,95 C1200,130 1350,85 1440,55 L1440,220 L0,220 Z"
            fill="#F4F7FC"
          />
          <path
            d="M0,155 C360,210 720,90 1080,135 C1260,158 1370,125 1440,105 L1440,220 L0,220 Z"
            fill="#EFF6FF"
            fillOpacity="0.7"
          />
        </svg>
      </div>

      <Container className="relative z-10 pt-8 pb-12 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 gap-y-8 gap-x-6 md:gap-y-10 lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:gap-x-8 lg:gap-y-6 xl:gap-x-10">
          {/* 1. Introduction (Left Top on Desktop, 1st on Mobile) */}
          <div className="order-1 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:self-end">
            <HeroIntroduction />
          </div>

          {/* 2. Photograph (Center on Desktop, 2nd on Mobile) */}
          <div className="order-2 lg:order-none lg:col-span-4 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-end">
            <HeroPortrait />
          </div>

          {/* 3. Capabilities (Right on Desktop, 3rd on Mobile) */}
          <div className="order-3 lg:order-none lg:col-span-3 lg:col-start-10 lg:row-span-2 lg:row-start-1 lg:self-center">
            <CapabilityList />
          </div>

          {/* 4. Actions & Social Links (Left Bottom on Desktop, 4th on Mobile) */}
          <div className="order-4 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-start lg:pt-1">
            <HeroActions />
          </div>
        </div>
      </Container>
    </section>
  );
}

