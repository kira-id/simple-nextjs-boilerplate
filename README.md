## Kira4i Next.js Scaffold

This repository is a scaffold/boilerplate for building web apps with Next.js. It gives you a clean starting point with sensible defaults and a small set of utilities you can opt into as your needs grow.

Key goals:

- Fast start with the App Router, TypeScript, and Tailwind CSS v4.
- Clear conventions in one place (AGENTS.md) generated from module configs.
- A route manifest generator used by the XML sitemap.

## Tech Stack

- Next.js 15 (App Router) with Turbopack dev
- React 19
- TypeScript 5
- Tailwind CSS v4 via `@tailwindcss/postcss` + `autoprefixer`
- ESLint 9 (flat config) with TypeScript and Vitest plugins
- Vitest 3 (test runner)
- `@supabase/supabase-js` client helper (SSR‑safe anon key)
- `lucide-react` icons

Note: Additional libraries appear in AGENTS.md because they are part of the default guidance. They are only added to `package.json` when you enable the corresponding module(s).

## Getting Started

Prereqs

- Node 18+ recommended
- pnpm (preferred). The repo’s conventions assume pnpm.

Setup

1. Install deps
   - `pnpm install`
2. Configure env (see `.env.example`)
   - `cp .env.example .env.local`
   - Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY`
   - Optional: set `NEXT_PUBLIC_BASE_PATH` if deploying under a subpath (e.g. `/my-app`)
3. Generate route manifest (required once after clone)
   - `node scripts/generate-routes.mjs`
   - This creates `src/lib/routes.generated.ts` and ensures `public/robots.txt` has a Sitemap line.
4. Start dev server
   - `pnpm dev`
   - Open http://localhost:3000

Project entry points

- App shell: `src/app/layout.tsx`
- Home page: `src/app/page.tsx`
- Styles: `src/app/globals.css` (Tailwind v4)
- Supabase server client: `src/server/supabase/client.ts`

## Scripts

- `pnpm dev` — Run Next.js dev server (Turbopack)
- `pnpm build` / `pnpm start` — Build and serve the production bundle
- `pnpm lint` / `pnpm lint:ci` / `pnpm lint:fix` — ESLint workflows
- `pnpm lint-changed` — Lint only files changed since the last Git commit baseline
- `pnpm format` / `pnpm format:check` — Prettier formatting
- `pnpm stylelint` / `pnpm stylelint:fix` — CSS linting
- `pnpm typecheck` — TypeScript project check
- `pnpm generate-routes` — Generate `src/lib/routes.generated.ts` and update `public/robots.txt`
- `pnpm prune-deps` — Prune unused dependencies (writes changes with `--apply`)
- `pnpm scan:staged` / `pnpm scan:all` / `pnpm scan:history` — Secret scanning (gitleaks)

## Environment

Required

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY`

Optional

- `NEXT_PUBLIC_BASE_PATH` or `BASE_PATH` — e.g. `/kira4i` when deploying under a subpath
- `NEXT_PUBLIC_SITE_URL` or `SITE_URL` — used by the route generator for absolute sitemap URLs

Security note

- This scaffold uses the Supabase publishable (anon) key on the server side, with Row Level Security expected to protect data. Do not use the service role key here.

## Routes and Sitemap

- `scripts/generate-routes.mjs` scans static routes in `src/app` and `src/pages`, merges any `public/sitemap-extra.json`, writes `src/lib/routes.generated.ts`, and ensures `public/robots.txt` contains a `Sitemap:` line.
- `src/app/sitemap.ts` uses the generated manifest to serve `/sitemap.xml`.
- If you see a compile error about `routes.generated.ts` missing, run the generator once after checkout.

## Modules & Conventions

- Module configs live in `conventions/*.json`.
- The `default` module is always included for baseline guidance.

## Project Notes

- This repository is a scaffold—replace the example home page and content with your app.
- UI uses Tailwind CSS v4 and avoids external images; visual elements are procedurally styled.
- Use App Router for new pages (`src/app/...`). The Pages Router stub exists only for compatibility.

## Repository Structure (high level)

- `src/app` — App Router pages and route files (e.g., `sitemap.ts`)
- `src/components` — Reusable global UI primitives (aliased as `@ui/*`)
- `src/features/<feature>/` — Feature slices
  - `ui/` — RSC by default; mark client parts with `'use client'`
  - `server/` — server actions/services; put `import 'server-only'` at the top
  - `lib/` — pure helpers for the feature
- `src/server/` — Cross-cutting server-only code (aliased as `@server/*`)
  - `supabase/` — server client and auth helpers
  - `services/` — domain-agnostic services
- `src/lib` — Environment-agnostic helpers (e.g., generated `routes.generated.ts`)
- `src/sql` — Raw SQL files (aliased as `@sql/*`)
- `conventions` — Module definitions (`default.json`, `gamedev.json`)
- `scripts` — Utilities (`generate-routes.mjs`, `lint-changed.js`, `prune-deps.js`)
- `public` — Static assets and `robots.txt`

Path aliases (tsconfig `paths`): `@features/*`, `@server/*`, `@ui/*`, `@lib/*`, `@sql/*`.

## FAQ

- The conventions list mentions libraries that aren’t installed?
  - Expected. They are part of the guidance. Only enabled modules add packages to `package.json`.
- How do I prune unused deps?
  - `node scripts/prune-deps.js` (dry-run). Review `prune-deps.report.json` and `package.pruned.json`. Use `--apply` to write changes (will back up `package.json`).

---

Happy hacking! If anything is unclear or you want this scaffold to include more batteries by default, open an issue or enable the relevant module.
