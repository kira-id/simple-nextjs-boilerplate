# Project Conventions

> These conventions are generated from @conventions.
> This repository covers the src of a Next.js project, you can know everything about it in this conventions. Do not generate src path.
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
- Organize feature code under features/<feature> with ui/, server/, and lib/ subfolders.
- Global UI primitives live in @ui/* (components). Keep them presentational and reusable.
- Server-only code lives in @server/* (server/**). Place `import 'server-only'` at the top of those files.
- Client components must NOT import @server/* (ESLint enforces this in UI folders).
- Prefer Server Components; add 'use client' only when interactivity/state is required.
- Keep App Router pages (app) lean; route shells only. Feature UI lives under features.
- Use path aliases: @features/*, @server/*, @ui/*, @lib/*, @sql/* for clear boundaries.
- Code with best practices: TypeScript strict mode, prefer small pure functions and explicit return types, avoid 'any', validate inputs and handle errors explicitly, ensure a11y (semantic HTML, labels, focus states), be performance-aware (memoization, useCallback/useMemo, Suspense/streaming), follow security hygiene (no secrets client-side, validate env, sanitize/escape), keep linting/formatting enforced (ESLint + Prettier), and add focused tests where they provide value.

## Available Libraries to Use

- **@react-three/fiber**: ^9.3.0 - Building 3D scenes with React components using Three.js
- **@supabase/ssr**: ^0.7.0 - Handling server-side rendering with Supabase authentication
- **@supabase/supabase-js**: ^2.57.4 - Handling backend services including database, authentication, and storage
- **@tanstack/react-query**: ^5.87.1 - Managing server state and data fetching with caching
- **class-variance-authority**: ^0.7.0 - Creating reusable component variants with consistent styling
- **clsx**: ^2.1.1 - Conditionally combining CSS class names
- **framer-motion**: ^12.23.12 - Creating complex UI animations and transitions
- **immer**: ^10.1.3 - Simplifying immutable state updates in complex reducers
- **lucide-react**: ^0.474.0 - Providing SVG icons for UI components
- **next**: 15.5.2 - Building the main web application with server-side rendering and API routes
- **react**: 19.1.0 - Creating interactive UI components for the web application
- **react-dom**: 19.1.0 - Rendering React components in the browser DOM
- **recharts**: ^3.2.1 - Composable charting library built on React components
- **tailwind-merge**: ^2.6.0 - Resolving conflicts in Tailwind CSS class names
- **three**: ^0.180.0 - Building 3D experiences and visualizations in the browser
- **zod**: ^4.1.8 - TypeScript-first schema validation with static type inference
- **zustand**: ^5.0.8 - Managing global application state

