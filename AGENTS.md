# Repository Guidelines

## Project Structure & Module Organization

- `src/app` — Next.js App Router entry (preferred). `src/pages` exists for compatibility only.
- `src/components` — Reusable UI primitives (aliased as `@ui/*`).
- `src/features/<feature>/` — Feature slices (`ui/`, `server/`, `lib/`).
- `src/server` — Cross‑cutting server‑only code (aliased as `@server/*`).
- `src/lib` — Env‑agnostic helpers (includes generated `routes.generated.ts`).
- `src/sql` — Raw SQL files (aliased as `@sql/*`).
- `public` — Static assets and `robots.txt`.
- `modules/configs` — Optional module packs; toggle via scripts in `scripts/`.

## Build, Test, and Development Commands

- `pnpm install` — Install dependencies.
- `pnpm dev` — Run the dev server (Turbopack) on http://localhost:3000.
- `pnpm build` / `pnpm start` — Production build and serve.
- `pnpm lint` / `pnpm lint:fix` — Lint (ESLint 9, flat config) and auto‑fix.
- `pnpm typecheck` — Strict TypeScript check (`tsc --noEmit`).
- `node scripts/generate-routes.mjs` — Generate `src/lib/routes.generated.ts` and ensure a `Sitemap:` line in `public/robots.txt` (also runs on `prebuild`).
- Module toggles: `pnpm enable-module <name>` / `pnpm disable-module <name>` (e.g., `pnpm enable-gamedev`).

## Coding Style & Naming Conventions

- TypeScript, strict mode; path aliases in `tsconfig.json` (`@/*`, `@ui/*`, `@server/*`, etc.).
- Prefer App Router (RSC by default). Mark client components with `'use client'`.
- Server‑only files go in `src/server/*` and may import `server-only`.
- ESLint: extends `next/core-web-vitals` + TypeScript rules; UI layers cannot import `@server/*`.
- Naming: React components `PascalCase` (e.g., `Footer.tsx`); files/dirs in features use `kebab-case`.

## Testing Guidelines

- No test runner is configured by default. If you add tests, prefer Vitest + React Testing Library.
- Place tests near code or under `__tests__/`; name files `*.test.ts(x)`.
- Update `package.json` (`test` script) and adjust `tsconfig.json` excludes if you introduce tests.

## Commit & Pull Request Guidelines

- Use Conventional Commits where possible: `feat:`, `fix:`, `refactor:`, `docs:`, `chore:`, `ci:`. Example: `feat: add route manifest generator`.
- Keep subjects ≤72 chars; imperative mood; add context in the body when useful.
- PRs must include: clear description, linked issues, screenshots/recordings for UI changes.
- Checks to pass before request review: `pnpm lint` and `pnpm typecheck` locally.
- CI: PRs trigger a Vercel Preview; `main` deploys to Production. Forked PRs won’t get secrets—maintainers may test locally or cherry‑pick.

## Security & Configuration Tips

- Copy envs: `cp .env.example .env.local`; set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY`.
- Never commit secrets (`.env.local` is git‑ignored). Use only the Supabase publishable key here—do not use the service role key.
