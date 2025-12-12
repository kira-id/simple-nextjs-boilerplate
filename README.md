# Simple Next.js Boilerplate

A minimal, production-ready Next.js 15 starter with TypeScript, Tailwind CSS v4, and Supabase integration. Designed for developers who want to build modern web applications quickly without unnecessary complexity.

## Why This Repository

This boilerplate provides a clean, opinionated foundation for Next.js projects with:
- **Zero-config setup** for core tooling (TypeScript, ESLint, Prettier, Tailwind)
- **Built-in Supabase client** with server-side safety
- **Automatic route manifest** and sitemap generation
- **Modern stack** (Next.js 15 App Router, React 19, Tailwind CSS v4)
- **Development best practices** (linting, formatting, type checking)

## Background

Created for developers who need:
- A starting point that follows Next.js best practices
- Minimal dependencies but with essential tooling pre-configured
- Clear conventions without being overly prescriptive
- Production-ready configuration from day one

## Use Cases

Ideal for:
- Building marketing sites with dynamic content
- Creating admin dashboards with Supabase backend
- Prototyping full-stack applications
- Projects requiring SEO-friendly static generation
- Teams wanting consistent code quality standards

## Quick Start

```bash
pnpm install
cp .env.example .env.local
# Edit .env.local with your Supabase credentials
node scripts/generate-routes.mjs
pnpm dev
```

Your app will be running at http://localhost:3000

## Detailed Installation and Usage

### Prerequisites
- Node.js 18+
- pnpm (recommended)

### Setup Steps

1. **Install dependencies**
   ```bash
   pnpm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with:
   - `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY` - Your Supabase anon key

3. **Generate routes** (required once)
   ```bash
   node scripts/generate-routes.mjs
   ```
   This creates:
   - `src/lib/routes.generated.ts` - Type-safe route manifest
   - Updates `public/robots.txt` with sitemap reference

4. **Start development server**
   ```bash
   pnpm dev
   ```

### Key Files

- **Entry points:**
  - `src/app/layout.tsx` - Root layout
  - `src/app/page.tsx` - Home page (empty starter)
  - `src/app/globals.css` - Tailwind CSS v4 styles

- **Supabase client:**
  - `src/server/supabase/client.ts` - Server-side Supabase client

- **Generated files:**
  - `src/lib/routes.generated.ts` - Route manifest (auto-generated)

### Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server with Turbopack |
| `pnpm build` | Create production build |
| `pnpm start` | Run production server |
| `pnpm lint` | Run ESLint |
| `pnpm lint:fix` | Auto-fix linting issues |
| `pnpm format` | Format code with Prettier |
| `pnpm typecheck` | TypeScript type checking |
| `pnpm generate-routes` | Regenerate route manifest |
| `pnpm scan:staged` | Secret scanning (gitleaks) |

## Development Progress

### What's Included
- ✅ Next.js 15 with App Router
- ✅ TypeScript 5 configuration
- ✅ Tailwind CSS v4 with dark mode support
- ✅ Supabase client integration
- ✅ Route manifest generator
- ✅ XML sitemap generation
- ✅ ESLint with TypeScript support
- ✅ Prettier formatting
- ✅ Stylelint for CSS
- ✅ Git hooks for pre-commit checks
- ✅ Secret scanning integration

### What's Not Yet Solved
- Authentication flows (Supabase Auth not configured)
- Database migrations
- API route examples
- Testing setup (Vitest mentioned but not configured)
- CI/CD pipeline configuration
- Docker setup
- Internationalization
- Advanced caching strategies
- Performance monitoring

## Architecture

```
src/
├── app/          # App Router pages
├── components/   # Reusable UI components
├── features/     # Feature modules
├── lib/          # Shared utilities
├── server/       # Server-side code
└── sql/          # SQL files
```

## Conventions

- Use App Router (`src/app`) for all new pages
- Server components by default, add `'use client'` only when needed
- Feature organization: `src/features/<name>/` with `ui/`, `server/`, `lib/` subdirectories
- Server-only code must import `'server-only'` at top
- Path aliases: `@features/*`, `@server/*`, `@ui/*`, `@lib/*`, `@sql/*`

## License

This project is licensed under the [Apache License 2.0](LICENSE).

## Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Follow existing code style
4. Add tests for new features
5. Submit a pull request

For major changes, please open an issue first to discuss the proposed changes.

---

Built with ❤️ for developers who want to ship fast without sacrificing quality.
