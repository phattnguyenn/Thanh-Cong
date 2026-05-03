# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Artifacts

### Lái Xe Thành Công (`artifacts/thanh-cong`)
Full Next.js 15 marketing website for a Vietnamese driving school (Trung Tâm Đào Tạo và Sát Hạch Lái Xe Thành Công). Minimal dark cinematic design (inspired by loginord.framer.website).

**Stack:**
- Next.js 15.3.3 + React 19.1.0 (App Router, SSR/SEO)
- Tailwind CSS v3.4.17
- Framer Motion 11 (downgraded from v12 due to React 19 compat issues)
- Embla Carousel, Lucide React
- Port: 19846

**Design tokens:** `#1C1817` bg-primary, `#363130` bg-secondary, `#46403F` bg-tertiary, `#C8102E` accent red

**Fonts:** Urbanist (headings), Inter (body + Vietnamese), Sometype Mono (mono labels)

**Sections (in order):**
1. Hero — Full-bleed background image, clip-path H1 animation, stats CountUp, floating CTAs
2. TrustTicker — CSS marquee (pure CSS `@keyframes ticker`, no framer-motion)
3. CoursesGrid — 3 license classes (B Auto, B Manual, C1)
4. ProcessTimeline — 8-step sticky left / scrolling right
5. WhyUsStats — CountUp stats + pillar cards
6. Schedule — Table of upcoming class dates
7. Testimonials — Embla Carousel
8. NewsPreview — 4-card grid
9. PartnersMarquee — CSS marquee with partner logos (uses `<img>` not Next.js `<Image>` to avoid dimension warnings)
10. ContactSection — Formspree form (endpoint: `https://formspree.io/f/myknkpjk`)

**Components:** Header (transparent → blur on scroll), Footer, PopupSystem (main 25s/scroll 60%, exit-intent, sticky bar, floating phone/Messenger/Zalo buttons), PillButton, ChevronTicker (CSS), Marquee (CSS), CountUp (IntersectionObserver), RevealText (framer-motion clipPath whileInView)

**SEO:** `app/sitemap.ts`, `app/robots.ts`, JSON-LD structured data (DrivingSchool schema) in layout

**Known notes:**
- CSS ticker classes in `globals.css`: `.animate-ticker-slow` (40s), `.animate-ticker-medium` (30s), `.animate-ticker-fast` (25s)
- `suppressHydrationWarning` on `<body>` to suppress framer-motion SSR style attribute diffs
- Production build uses `next build` + `next start` (configured in artifact.toml)
- Images in `public/images/` (16 files from attached_assets)

---

## Monorepo Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
