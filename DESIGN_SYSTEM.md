# DESIGN_SYSTEM.md — Charanjeet MVN Portfolio V2

This document is the permanent visual and frontend engineering specification for **Charanjeet MVN — Portfolio V2**. Every page, section, and component implemented in subsequent phases must conform strictly to this specification.

---

## 1. Brand Identity

- **Professional Name:** Charanjeet MVN
- **Monogram:** `CM`
- **Brand Positioning:** `AI/ML Engineer | Software Engineer | Applied AI Enthusiast`
- **Design Tone:** Premium, clean, modern, minimal, technically sophisticated, spacious, and highly readable. Avoid generic dark-neon developer templates, heavy glassmorphism, excessive gradients, or decorative noise.

---

## 2. CM Monogram Specifications

The `CM` mark (`components/shared/cm-monogram.tsx`, `app/icon.svg`, and `public/icons/cm-monogram.svg`) combines a geometric `C` and `M` (`3.2` stroke weight on a `40 × 40` square grid) rendered in `#FFFFFF` inside a rounded-square electric-blue (`#2563EB`) emblem (`rx="10"`) with a subtle `1.5px` specular inner rim.

### Usage Contexts
| Context | Component / Asset | Treatment |
| :--- | :--- | :--- |
| Website Navbar | `BrandLogo` (`size="md"`, `tone="tile"`) | Rounded-square `#2563EB` tile with white `CM` + `Charanjeet MVN` in `#0F172A` (`17px` bold) |
| Website Footer | `BrandLogo` (`size="sm"`, `tone="tile"`) | Rounded-square `#2563EB` tile with white `CM` + `Charanjeet MVN` + positioning subtitle |
| Loading Screen | `app/loading.tsx` (`size="xl"`, `tone="tile"`) | Centered `64px` rounded-square `#2563EB` tile with soft-blue ambient pulse |
| Browser Favicon | `app/icon.svg` | Identical `40 × 40` rounded-square `#2563EB` tile with white `CM` monogram |
| Hero Watermark | `CMMonogram` (`tone="brand"`) | Unboxed `#2563EB` `CM` geometry at `3.5%` opacity behind hero canvas |

### Clear Space & Sizing
- Minimum inline height: `16px` (`size="xs"`).
- Navbar height: `28px` (`size="md"`).
- Maintain at least `0.5×` monogram height of clear space around standalone mark placements.
- Never apply drop shadows, gradients, or outlines directly onto the vector strokes.

---

## 3. Approved Color Palette

| Token | CSS Variable | Hex | Role |
| :--- | :--- | :--- | :--- |
| White | `--bg-page` | `#FFFFFF` | Primary page canvas, cards, header surface |
| Soft Blue Background | `--bg-soft-blue` | `#F4F7FC` | Secondary section wash, soft card visuals, tech pills, footer tint |
| Accent Tint | `--bg-accent-tint` | `#EFF6FF` | Capability icon boxes, status pills, subtle hover fills |
| Royal Blue | `--brand-royal` | `#2563EB` | Primary CTAs, active nav indicators, highlights, monogram, section bars |
| Royal Blue Hover | `--brand-royal-hover` | `#1D4ED8` | Primary CTA hover & pressed states |
| Royal Blue Soft | `--brand-royal-soft` | `#DBEAFE` | Subtle blue borders, text selection highlight |
| Sky Ring | `--brand-sky-ring` | `#93C5FD` | Outline pill border, interactive card hover border |
| Deep Navy | `--text-navy` | `#0F172A` | Primary headings, display name, card titles, strong labels |
| Body Slate | `--text-body` | `#334155` | Bio copy, navigation items, pill text |
| Secondary Text | `--text-secondary` | `#64748B` | Subtitles, card descriptions, strip labels, captions |
| Muted Slate | `--text-muted` | `#94A3B8` | Tertiary metadata, planned indicators |
| Default Border | `--border-default` | `#E2E8F0` | Hairlines, card strokes, overview strip dividers |
| Strong Border | `--border-strong` | `#CBD5E1` | Secondary button borders |

### Color Restraint Rules
- `#FFFFFF` and `#F4F7FC` must dominate >85% of viewport surface area.
- `#2563EB` is reserved strictly for focal brand accents (second word/highlight in headings, primary CTA, active indicator, capability icons, section bar).
- Never introduce neon, purple, cyan-glow, or multi-stop rainbow gradients.

---

## 4. Typography System

### Evaluation: Geist vs. Inter vs. Manrope
1. **Geist (`Geist` + `Geist_Mono`) — Selected:**
   - **Strengths:** Engineered neo-grotesque proportions with tight display tracking, crisp numeric/punctuation rendering, high x-height for UI readability, and an integrated `Geist_Mono` companion for `01`–`04` indices and restrained technical tags.
   - **Alignment with Reference:** Matches the sharp, modern, technically grounded letterforms of the approved homepage design across both large display titles (`Charanjeet MVN`) and compact UI labels.
2. **Inter (Evaluated Alternative):**
   - **Strengths:** Industry-standard body legibility at `14px`–`16px`; slightly softer display personality at `48px+`. Retained in CSS fallback stack (`ui-sans-serif, system-ui`).
3. **Manrope (Evaluated Alternative):**
   - **Strengths:** Geometric roundness works well for marketing headers, but wider character metrics can reduce density in compact tech-tag rows and metadata strips.

### Type Scale
| Role | Size / Line Height | Weight | Tracking | Color |
| :--- | :--- | :--- | :--- | :--- |
| Display Name | `44px–56px` / `1.05` | `700` (Bold) | `-0.03em` | `#0F172A` + `#2563EB` |
| Hero Headline | `26px–32px` / `1.2` | `700` (Bold) | `-0.025em` | `#0F172A` + `#2563EB` |
| Section Heading | `24px–28px` / `1.25` | `700` (Bold) | `-0.02em` | `#0F172A` |
| Card Title | `18px–20px` / `1.3` | `700` (Bold) | `-0.015em` | `#0F172A` |
| Body Copy | `15px–16px` / `1.65` | `400` (Regular) | `0` | `#334155` / `#64748B` |
| UI / Button Label | `13px–14px` / `1` | `600` (Semibold) | `-0.01em` | Contextual |
| Technical Label / Index | `11px–12px` (`font-mono`) | `500–600` | `-0.01em` | `#2563EB` / `#64748B` |

---

## 5. Spacing, Layout & Grid System

- **Container Max Width:** `1220px` (`Container` default), centered with responsive horizontal padding (`16px` mobile, `24px` tablet, `32px` desktop).
- **Header Height:** `72px` (`sticky top-0`, `bg-white/95`, `border-b border-[#E2E8F0]`).
- **Hero Grid (Desktop):** Asymmetric 12-column composition:
  - Left column (`5 cols`): Role badge, Display name, Headline, Left-accented intro bio, CTA buttons, Social row.
  - Center column (`4 cols`): Portrait framing with soft `#EFF6FF` / `#F4F7FC` organic backdrop.
  - Right column (`3 cols`): Vertical stack of 4 capability highlights (`IconBox` + title + subtitle).
- **Overview Strip:** Single full-width elevated white card overlapping the hero base, divided into 5 equal horizontal columns (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-5`) with vertical hairline dividers on desktop.
- **Featured Projects Layout:** Vertical stack of full-width horizontal project sections (`flex flex-col gap-6 sm:gap-7`) occupying the full `1220px` content container.
- **Section Vertical Rhythm:** `64px–88px` desktop section padding (`py-16 lg:py-20`).

---

## 6. Component Styling

### Button Variants (`components/ui/button.tsx`)
- **`primary`:** Solid `#2563EB` background, `#FFFFFF` text, `rounded-xl` (`12px`), `h-11` (`44px`), hover `#1D4ED8`. Used for primary CTAs (`Explore Projects ->`).
- **`secondary`:** `#FFFFFF` background, `1px solid #CBD5E1` border, `#0F172A` text, `rounded-xl`, `h-11`, hover `#F4F7FC`. Used for secondary CTAs (`Download Resume`).
- **`outline-pill`:** `#FFFFFF` background, `1px solid #93C5FD` border, `#2563EB` text, `rounded-full`, `h-9` (`36px`). Used for the header `Resume` button.
- **`ghost`:** Transparent surface, `#334155` text, subtle `#F4F7FC` hover fill.

### Badge & Pill Variants (`components/ui/badge.tsx`)
- **`status`:** `#EFF6FF` fill, `1px solid #DBEAFE`, `rounded-full`, optional `#2563EB` dot indicator. Used for hero positioning pill.
- **`category`:** `#FFFFFF` / `95%` fill, `1px solid #DBEAFE`, `#2563EB` semibold text, `rounded-full`. Used in card top-right preview headers.
- **`tech`:** `#F4F7FC` fill, `1px solid #E2E8F0`, `#334155` text, `rounded-md` (`6px`). Used for stack tags.
- **`index`:** Monospace `01`–`04` pill in `#FFFFFF` with `#DBEAFE` border and `#2563EB` text.

### Horizontal Project Showcase Entry (`components/projects/project-card.tsx`)
- Radius: `rounded-xl` (`12px`), `1px solid #E2E8F0` border, `#FFFFFF` background, generous padding (`p-6 sm:p-8 lg:p-9`).
- Information Hierarchy:
  1. **Top Metadata Row:** Left (`01` monospace pill + primary/secondary category badges); Right (optional verified year + status/contribution pill).
  2. **Title & Tagline:** Bold `#0F172A` project heading paired with concise `#2563EB` one-line tagline.
  3. **Technical Summary:** Readable paragraph explaining problem, functionality, and engineering contribution.
  4. **Tech Stack:** Compact horizontal `tech` pills.
  5. **Bottom Action Bar:** Divided by a subtle `1px solid #E2E8F0` rule; left expandable `Technical Deep-Dive & Q&A` panel, right verified repository/demo/overview links.

### IconBox (`components/ui/icon-box.tsx`)
- `44px × 44px` (`h-11 w-11`), `rounded-xl`, `#EFF6FF` fill, `1px solid #DBEAFE`, `#2563EB` Lucide stroke icon (`strokeWidth={1.75}`).

### Section Header (`components/shared/section-header.tsx`)
- `4px × 24px` rounded royal-blue vertical bar (`#2563EB`) paired with `24px–28px` bold `#0F172A` title and optional right-aligned `#2563EB` action link (`View All Projects ->`).

---

## 7. Shadows & Borders

- **Hairline Border:** `1px solid #E2E8F0`
- **Card Shadow:** `0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -12px rgba(15, 23, 42, 0.08)`
- **Card Hover Shadow:** `0 4px 10px rgba(15, 23, 42, 0.05), 0 16px 32px -12px rgba(37, 99, 235, 0.12)`
- **Overview Strip Shadow:** `0 10px 30px -12px rgba(15, 23, 42, 0.08)`

---

## 8. Responsive Breakpoints

Following Tailwind CSS standard mobile-first breakpoints:
- **Base (`< 640px`):** Single-column layout, stacked hero content, mobile drawer navigation.
- **`sm` (`640px`):** 2-column overview strip, horizontal CTA alignment.
- **`md` (`768px`):** Desktop header navigation visible (`md:flex`), two-column deep-dive layout inside expanded project panels.
- **`lg` (`1024px`):** 3-part asymmetric hero layout, 5-column overview strip with vertical dividers.
- **`xl` (`1280px`):** Full `1220px` container width with horizontal full-width stacked project entries.

---

## 9. Animation Principles

- **Restraint First:** Motion clarifies hierarchy and interaction; never animate continuously or distract from reading.
- **Timing & Easing:** Standard cubic-bezier `[0.22, 1, 0.36, 1]` with short durations (`0.18s` fast interactions, `0.32s` element reveals).
- **Accessibility:** All motion wrappers (`MotionReveal`) inspect `useReducedMotion()` and fall back to static rendering when reduced motion is enabled.

---

## 10. Approved Homepage Layout Blueprint (V2 Complete)

1. **Navigation:** Desktop sticky `SiteHeader` (`CM` monogram + `Charanjeet MVN`, `Home | Skills | Work | About | Recognition | Experience | Contact`, `Resume` pill) + mobile-only `FloatingNavDock`.
2. **01 · Signature Hero (`#home`):** Oversized `CHARANJEET.` / central vertical portrait / `MVN` composition, rotating role descriptor, floating quadrant identity pills, headline (`Engineering Intelligence. Building What Matters.`), CTAs, and social links.
3. **02 · Credibility Marquee:** Seamless scrolling ticker of verified institutional, project, and community milestones.
4. **03 · Engineering Capabilities (`#skills`):** `Engineered at the Core.` 2×3 numbered specification matrix (`01`–`06`).
5. **04 · Work Archive (`#work`):** Full-width horizontal project showcase entries (`01`–`05`) with system flow previews, explicit maturity statuses (`IN DEVELOPMENT`, `Prototype`, `Active Contribution`, `Application Concept`), and expandable `Technical Deep-Dive & Q&A`.
6. **05 · About Me (`#about`):** Editorial profile (`ABOUT / 01`, `EngineeringSnapshot`, `EngineeringWorkflow`, `CurrentFocus`, `EngineeringInterests`, `TechnicalToolkit`, `EducationProfile`).
7. **06 · Academic Credibility & Recognition (`#recognition`):** Chronological ledger of verified contributions, leadership, and hackathon participation.
8. **07 · Experience & Career (`#experience`):** Horizontal editorial timeline on desktop and vertical timeline on mobile.
9. **08 · Leadership & Community (`#leadership`):** Asymmetric two-track showcase for ACM-W SRM Corporate Relations and developer community events.
10. **09 · Testimonials:** Hidden unless verified mentor/collaborator quotes exist in `data/testimonials.ts`.
11. **10 · Technical FAQ (`#faq`):** Interactive recruiter Q&A accordion.
12. **11 · Contact & Footer (`#contact`):** Closing CTA with `mailto:`-backed inquiry composer and subtle large-scale `CHARANJEET MVN` footer watermark.

