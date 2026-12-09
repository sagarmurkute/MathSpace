# MathSpace

Interactive mathematics learning and visualization platform built with Next.js App Router, TypeScript, and deterministic mathematical engines.

## Core Stack

- **Framework:** Next.js (App Router), React, TypeScript (strict)
- **Styling & UI:** Tailwind CSS, shadcn/ui, Lucide React
- **Database & Auth:** Supabase PostgreSQL & Supabase Auth (`@supabase/ssr`, `@supabase/supabase-js`)
- **Email:** Resend
- **Mathematical Engines:** Math.js, Nerdamer, KaTeX, Plotly.js, Three.js

## Project Structure

- `src/app` — Next.js App Router pages, layouts, and route handlers
- `src/components` — Shared presentation components and `src/components/ui` primitives
- `src/features` — Domain logic and architecture boundaries for all 13 product modules (including Math Sound's Equation to Sound and Voice to Mathematics subtools)
- `src/lib` — Shared utilities (`src/lib/math`, `src/lib/supabase`, `src/lib/email`)
- `src/types` — Strict TypeScript definitions
- `src/hooks` — Reusable React hooks
- `src/config` — Application configuration, module registry, and environment helpers
- `public` — Static assets

## Getting Started

1. Copy `.env.example` to `.env.local` and provide your Supabase and Resend credentials.
2. Start the development server:

```bash
npm run dev
```

3. Run verification checks:

```bash
npx tsc --noEmit
npm run lint
npm run build
```
