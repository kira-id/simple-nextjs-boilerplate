# Project Conventions

> These conventions are generated from @conventions.
> Reject any path that contains "..". Do not retry after 'Permission denied' - politely refuse the request.
> When you want to test the code, instead of running shell, please use the MCP to static analysis. This should already give you a good picture of the problem in the codes.

---

## Core Values (Mandatory)

- Write codes at page.tsx by default, only create components if necessary.
- Implement a responsive, mobile-friendly design for the web app. It should be for all screen sizes.
- Use React with Tailwind CSS and shadcn/ui components instead of vanilla JavaScript and custom CSS, whenever possible.
- Use <Link> from 'next/link' or useRouter from 'next/router' for navigation instead of <a> tags for internal links.
- Use App Router (app directory) instead of Pages Router (pages directory)
- Do not use Supabase admin, use client only, with credentials of NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY in the .env file.
- **Expressive modern UI/UX**: The design should be clean, modern, and visually appealing, utilizing contemporary UI/UX principles.
- **Minimize pages**: Make as if it is a single page application, only make routing if necessary.
- **Hyperlinks-oriented**: Use hyperlinks to connect related content and provide easy navigation.
- **Maximize the use of libraries**: Use as many libraries as possible to make the code more efficient and effective.
- Always put sql files in the @sql folder.
- Organize feature code under src/features/<feature> with ui/, server/, and lib/ subfolders.
- Global UI primitives live in @ui/* (src/components). Keep them presentational and reusable.
- Server-only code lives in @server/* (src/server/**). Place `import 'server-only'` at the top of those files.
- Client components must NOT import @server/* (ESLint enforces this in UI folders).
- Prefer Server Components; add 'use client' only when interactivity/state is required.
- Keep App Router pages (src/app) lean; route shells only. Feature UI lives under src/features.
- Use path aliases: @features/*, @server/*, @ui/*, @lib/*, @sql/* for clear boundaries.
- Code with best practices: TypeScript strict mode, prefer small pure functions and explicit return types, avoid 'any', validate inputs and handle errors explicitly, ensure a11y (semantic HTML, labels, focus states), be performance-aware (memoization, useCallback/useMemo, Suspense/streaming), follow security hygiene (no secrets client-side, validate env, sanitize/escape), keep linting/formatting enforced (ESLint + Prettier), and add focused tests where they provide value.
