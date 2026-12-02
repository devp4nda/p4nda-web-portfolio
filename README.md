# devp4nda — Web Portfolio (`p4nda-web-portfolio`)

Personal engineering portfolio for **Eduardo C. Catahuran Jr.** (`devp4nda`) — Software Engineer, AI-Workflow Engineer & CSIT Educator based in Tagum City, Davao del Norte, Philippines (`UTC+8`).

## Problem & Positioning

Built to communicate shipped and prototype engineering work honestly without inflated agency claims or exposed private institutional data. Each flagship project is presented as an architectural case study covering the real operational problem, system design decisions, verification baseline, and explicit scope boundaries while keeping private institutional repositories and internal media excluded.

## Honest Build Status

- **Status:** Active build (`v0.1.0`), verified locally with TypeScript, ESLint, Vitest data-guardrail tests, Next.js production build, and desktop/mobile browser checks.
- **Privacy & Redaction:** Private repositories (`devp4nda/second-brain`, `devp4nda/internship-endorsement-manager`, `devp4nda/internship-deployment-reminder`), the rendered PhotoGrade Quick-Start walkthrough video, real student rosters, and live institutional links remain excluded from this repository.

## Design System & Stack

- **Visual Direction:** Bluish architectural editorial layout (`Deep Blueprint Dark` default `#08111F` with a persistent `Light Drafting Paper` toggle `#F4F7FC`), numbered blueprint plates (`PLATE 01`–`PLATE 05`), and custom inline SVG architecture schematics.
- **Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, `lucide-react`, `IBM Plex Sans` & `IBM Plex Mono` (`next/font/google`), Vitest.

## Setup & Commands

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Run verification checks
pnpm typecheck
pnpm lint
pnpm test
pnpm build

# Run production server locally
pnpm start
```
