"use client";

import {
  ArrowRight,
  Code2,
  Cpu,
  Download,
  FlaskConical,
  Zap,
} from "lucide-react";
import { SITE_IDENTITY } from "@/data/site";
import { BrandLogo } from "@/components/shared/brand-logo";
import { CMMonogram } from "@/components/shared/cm-monogram";
import { Container } from "@/components/shared/container";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { IconBox } from "@/components/ui/icon-box";

const COLOR_SWATCHES = [
  { name: "White", hex: "#FFFFFF", token: "--bg-page", lightText: false },
  { name: "Soft Blue", hex: "#F4F7FC", token: "--bg-soft-blue", lightText: false },
  { name: "Accent Tint", hex: "#EFF6FF", token: "--bg-accent-tint", lightText: false },
  { name: "Royal Blue", hex: "#2563EB", token: "--brand-royal", lightText: true },
  { name: "Deep Navy", hex: "#0F172A", token: "--text-navy", lightText: true },
  { name: "Secondary Slate", hex: "#64748B", token: "--text-secondary", lightText: true },
  { name: "Border Hairline", hex: "#E2E8F0", token: "--border-default", lightText: false },
] as const;

export function FoundationPreview() {
  return (
    <main className="bg-[radial-gradient(ellipse_at_top,_#EFF6FF_0%,_#FFFFFF_55%)] py-12 sm:py-16">
      <Container className="space-y-12">
        {/* Phase 01 Intro Banner */}
        <MotionReveal>
          <div className="space-y-4">
            <Badge variant="status" dot>
              Phase 01 &middot; Project Foundation &amp; Design System Preview
            </Badge>
            <h1 className="text-3xl font-bold tracking-[-0.03em] text-navy sm:text-5xl leading-[1.08]">
              {SITE_IDENTITY.name.split(" ")[0]}{" "}
              <span className="text-royal">{SITE_IDENTITY.name.split(" ")[1]}</span>
            </h1>
            <p className="max-w-2xl border-l-2 border-sky-ring pl-4 text-base text-secondary leading-relaxed">
              {SITE_IDENTITY.positioning}. Visual design tokens, brand monogram,
              typography scale, and foundational UI primitives established ahead of
              Phase 02 homepage composition.
            </p>
          </div>
        </MotionReveal>

        {/* Brand Identity & CM Monogram */}
        <MotionReveal delay={0.05}>
          <section className="space-y-5">
            <SectionHeader
              title="Brand Identity & CM Monogram"
              subtitle="Scalable vector emblem across navbar, footer, favicon, and mobile views."
            />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <Card variant="elevated" className="flex flex-col justify-between gap-6">
                <span className="font-mono text-xs font-medium text-secondary">
                  Navbar Lockup
                </span>
                <div className="flex items-center justify-center rounded-xl border border-border bg-soft-blue/50 py-8">
                  <BrandLogo href="" size="md" />
                </div>
                <p className="text-xs text-secondary">
                  Royal blue geometric monogram paired with Deep Navy wordmark.
                </p>
              </Card>

              <Card variant="elevated" className="flex flex-col justify-between gap-6">
                <span className="font-mono text-xs font-medium text-secondary">
                  Monogram Scale
                </span>
                <div className="flex items-center justify-center gap-6 rounded-xl border border-border bg-soft-blue/50 py-7">
                  <CMMonogram size="sm" tone="brand" />
                  <CMMonogram size="md" tone="brand" />
                  <CMMonogram size="lg" tone="brand" />
                </div>
                <p className="text-xs text-secondary">
                  Consistent stroke geometry from 20px compact UI to 48px display.
                </p>
              </Card>

              <Card variant="elevated" className="flex flex-col justify-between gap-6">
                <span className="font-mono text-xs font-medium text-secondary">
                  Favicon &amp; App Tile
                </span>
                <div className="flex items-center justify-center gap-5 rounded-xl border border-border bg-soft-blue/50 py-6">
                  <CMMonogram size="sm" tone="tile" />
                  <CMMonogram size="md" tone="tile" />
                  <CMMonogram size="lg" tone="tile" />
                </div>
                <p className="text-xs text-secondary">
                  High-contrast inverted tile for browser tabs and social previews.
                </p>
              </Card>
            </div>
          </section>
        </MotionReveal>

        {/* Color Palette */}
        <MotionReveal delay={0.08}>
          <section className="space-y-5">
            <SectionHeader
              title="Approved Color System"
              subtitle="Restrained light-first palette anchored by White, Soft Blue, Royal Blue, and Deep Navy."
            />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
              {COLOR_SWATCHES.map((swatch) => (
                <Card key={swatch.name} variant="outlined" padding="sm" className="space-y-3">
                  <div
                    className="h-16 w-full rounded-xl border border-border/80"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-navy">
                      {swatch.name}
                    </p>
                    <p className="font-mono text-[11px] text-secondary">
                      {swatch.hex}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        </MotionReveal>

        {/* Typography & Foundational Controls */}
        <MotionReveal delay={0.1}>
          <section className="space-y-5">
            <SectionHeader
              title="Typography & Foundational Primitives"
              subtitle="Geist Sans + Geist Mono hierarchy paired with approved button, badge, and icon-box variants."
            />
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Card variant="elevated" className="space-y-5">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="text-sm font-semibold text-navy">
                    Type Hierarchy (Geist)
                  </span>
                  <span className="font-mono text-xs text-royal">
                    Sans + Mono
                  </span>
                </div>
                <div className="space-y-3">
                  <p className="text-3xl font-bold tracking-tight text-navy">
                    Display Heading <span className="text-royal">Accent</span>
                  </p>
                  <p className="text-xl font-bold tracking-tight text-navy">
                    Section Title &mdash; Tight Tracking
                  </p>
                  <p className="text-sm text-secondary leading-relaxed">
                    Body text uses balanced slate tones and generous line height
                    for effortless readability across desktop and mobile viewports.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <Badge variant="index">01</Badge>
                    <Badge variant="category">Category Pill</Badge>
                    <Badge variant="tech">Technical Label</Badge>
                    <Badge variant="status" dot>
                      Positioning Tag
                    </Badge>
                  </div>
                </div>
              </Card>

              <Card variant="elevated" className="space-y-6">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="text-sm font-semibold text-navy">
                    Buttons &amp; Icon Containers
                  </span>
                  <span className="font-mono text-xs text-royal">
                    Interactive
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="primary">
                    <span>Primary CTA</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button variant="secondary">
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Secondary</span>
                  </Button>
                  <Button variant="outline-pill" size="sm">
                    <span>Outline Pill</span>
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    Ghost Link
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <IconBox size="md" tone="blue">
                    <Cpu className="h-5 w-5" strokeWidth={1.75} />
                  </IconBox>
                  <IconBox size="md" tone="blue">
                    <Code2 className="h-5 w-5" strokeWidth={1.75} />
                  </IconBox>
                  <IconBox size="md" tone="blue">
                    <FlaskConical className="h-5 w-5" strokeWidth={1.75} />
                  </IconBox>
                  <IconBox size="md" tone="blue">
                    <Zap className="h-5 w-5" strokeWidth={1.75} />
                  </IconBox>
                  <span className="text-xs text-secondary">
                    44&times;44px soft-blue icon badges
                  </span>
                </div>
              </Card>
            </div>
          </section>
        </MotionReveal>
      </Container>
    </main>
  );
}

