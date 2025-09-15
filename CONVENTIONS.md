# Project Conventions

> These conventions are generated from @modules/configs.
> Use pnpm.

## Core Values (Mandatory)

- Implement a responsive, mobile-friendly design for the web app. It should be for all screen sizes.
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
- Theming: edit HSL tokens in src/app/globals.css (:root for light, .dark for dark).
- Tailwind maps tokens in src/tailwind.config.mjs; add a new color mapping only when introducing a new CSS variable.
- Switch theme by toggling <html class=\"dark\">; components should use token-based colors (hsl(var(--...))).
- Code with best practices: TypeScript strict mode, prefer small pure functions and explicit return types, avoid 'any', validate inputs and handle errors explicitly, ensure a11y (semantic HTML, labels, focus states), be performance-aware (memoization, useCallback/useMemo, Suspense/streaming), follow security hygiene (no secrets client-side, validate env, sanitize/escape), keep linting/formatting enforced (ESLint + Prettier), and add focused tests where they provide value.

## Core Libraries

- **[@supabase/ssr](https://www.npmjs.com/package/@supabase/ssr)**: ^0.7.0
- **[@supabase/supabase-js](https://www.npmjs.com/package/@supabase/supabase-js)**: ^2.57.4
- **[@tanstack/react-query](https://www.npmjs.com/package/@tanstack/react-query)**: ^5.87.1
- **[class-variance-authority](https://www.npmjs.com/package/class-variance-authority)**: ^0.7.0
- **[clsx](https://www.npmjs.com/package/clsx)**: ^2.1.1
- **[framer-motion](https://www.npmjs.com/package/framer-motion)**: ^12.23.12
- **[immer](https://www.npmjs.com/package/immer)**: ^10.1.3
- **[lucide-react](https://www.npmjs.com/package/lucide-react)**: ^0.474.0
- **[next-themes](https://www.npmjs.com/package/next-themes)**: ^0.4.6
- **[next](https://www.npmjs.com/package/next)**: 15.5.2
- **[react-dom](https://www.npmjs.com/package/react-dom)**: 19.1.0
- **[react](https://www.npmjs.com/package/react)**: 19.1.0
- **[tailwind-merge](https://www.npmjs.com/package/tailwind-merge)**: ^2.6.0
- **[zustand](https://www.npmjs.com/package/zustand)**: ^5.0.8

