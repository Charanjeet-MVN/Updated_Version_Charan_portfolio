# PROJECT_ROADMAP.md — Charanjeet MVN Portfolio V2

A phased, quality-controlled build plan for **Charanjeet MVN — Portfolio V2**. Every phase builds strictly on `DESIGN_SYSTEM.md` and keeps content separated in `data/`.

---

## Phase 01: Project Foundation & Design Architecture (Current)
- [x] Initialize clean local Next.js (App Router) + TypeScript + Tailwind CSS project (no Git/GitHub/Vercel).
- [x] Configure color tokens, surface/shadow variables, and Geist typography in `app/globals.css` and `app/layout.tsx`.
- [x] Create custom geometric `CM` monogram (`components/shared/cm-monogram.tsx`, `public/icons/cm-monogram.svg`, `app/icon.svg`).
- [x] Establish scalable folder structure (`app/`, `components/`, `data/`, `lib/`, `public/`).
- [x] Build foundational UI primitives (`Button`, `ButtonLink`, `Badge`, `Card`, `IconBox`, `Container`, `SectionHeader`, `MotionReveal`, `SiteHeader`, `SiteFooter`).
- [x] Author `DESIGN_SYSTEM.md` and `PROJECT_ROADMAP.md`.
- [x] Provide a temporary Phase 01 Design Foundation & Component Preview on `app/page.tsx` and verify the local dev server.

## Phase 02: Homepage Composition (Approved Visual Reference)
- Build the exact approved homepage composition in `components/sections/`:
  - **Hero Section:** Left intro block (positioning pill, `Charanjeet MVN` display title, headline, vertical-accent bio, primary/secondary CTAs, social links), Center portrait integration with soft blue organic backdrop, Right 4 capability highlight items.
  - **Overview Strip:** 5-column floating summary card (`Projects`, `Research Works`, `Hackathons`, `Leadership`, `Education`).
  - **Featured Projects Section:** 4 equally sized project cards (`01`–`04`) with top preview visuals, category pills, summaries, stack tags, and `Case Study ->` / repo / demo actions.
- Wire real verified user bio, portrait asset, resume file, and 4 featured projects into `data/`.

## Phase 03: Projects Index & Individual Project Case Studies
- Build `/projects` with filtering by domain/category and clean grid layout.
- Build dynamic `/projects/[slug]` case study pages covering architecture, engineering decisions, benchmarks/outcomes, stack, and links.

## Phase 04: About, Technical Expertise & Education
- Build `/about` narrative, engineering principles, and personal background.
- Integrate structured Technical Expertise matrix, Education timeline, and Certifications.

## Phase 05: Experience, Research & Achievements
- Build `/experience` timeline (roles, impact, systems built).
- Build `/research` works section and `/achievements` (hackathons, leadership, honors).

## Phase 06: Contact, SEO, Accessibility & Production Polish
- Build `/contact` section/page with validated contact channels.
- Add OpenGraph social preview images (featuring the `CM` monogram), sitemap, robots, and metadata polish.
- Run Lighthouse, responsive QA (mobile/tablet/desktop), keyboard navigation audit, and production `next build` check.

## Phase 07: Repository & Deployment (Only When Approved)
- Initialize Git repository, push to a new GitHub repository, and connect Vercel deployment once the complete local site is reviewed and approved.

