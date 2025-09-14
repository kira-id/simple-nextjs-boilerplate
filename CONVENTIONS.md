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
- Global UI primitives live in @ui/\* (src/components). Keep them presentational and reusable.
- Server-only code lives in @server/\* (src/server/\*\*). Place `import 'server-only'` at the top of those files.
- Client components must NOT import @server/\* (ESLint enforces this in UI folders).
- Prefer Server Components; add 'use client' only when interactivity/state is required.
- Keep App Router pages (src/app) lean; route shells only. Feature UI lives under src/features.
- Use path aliases: @features/_, @server/_, @ui/_, @lib/_, @sql/\* for clear boundaries.
- Theming: edit HSL tokens in src/app/globals.css (:root for light, .dark for dark).
- Tailwind maps tokens in src/tailwind.config.mjs; add a new color mapping only when introducing a new CSS variable.
- Switch theme by toggling <html class=\"dark\">; components should use token-based colors (hsl(var(--...))).
- Code with best practices: TypeScript strict mode, prefer small pure functions and explicit return types, avoid 'any', validate inputs and handle errors explicitly, ensure a11y (semantic HTML, labels, focus states), be performance-aware (memoization, useCallback/useMemo, Suspense/streaming), follow security hygiene (no secrets client-side, validate env, sanitize/escape), keep linting/formatting enforced (ESLint + Prettier), and add focused tests where they provide value.
- **Mobile-friendly**: Design with both keyboard and touch controls. Plan for vertical play orientation.
- **No placeholders**: Remove any fake or dead asset paths. Use real assets or procedural generation.
- **Correct collisions**: Hitboxes must precisely match visual representations.
- **Resolution & aspect**: Plan layout and scaling together for consistent experience across devices.
- **No data URLs**: Never use `data:image/png` as URLs
- **Real assets only**: Use either real CDN images or procedurally generated assets
- **Procedural generation**: When assets are missing, implement procedural generation
- **Pure 2D games**: Use Pixi.js with @pixi/react
- **Any 3D elements**: Use Three.js
- **Hybrid games**: Combine both as needed (Pixi.js for UI/HUD, Three.js for 3D elements)

## Core Libraries

- **[@pixi/react](https://www.npmjs.com/package/@pixi/react)**: ^8.0.3
- **[@react-three/drei](https://www.npmjs.com/package/@react-three/drei)**: ^10.7.5
- **[@react-three/fiber](https://www.npmjs.com/package/@react-three/fiber)**: ^9.3.0
- **[@react-three/rapier](https://www.npmjs.com/package/@react-three/rapier)**: ^2.1.0
- **[@supabase/ssr](https://www.npmjs.com/package/@supabase/ssr)**: ^0.7.0
- **[@supabase/supabase-js](https://www.npmjs.com/package/@supabase/supabase-js)**: ^2.57.4
- **[@tanstack/react-query](https://www.npmjs.com/package/@tanstack/react-query)**: ^5.87.1
- **[astar-typescript](https://www.npmjs.com/package/astar-typescript)**: ^1.2.7
- **[class-variance-authority](https://www.npmjs.com/package/class-variance-authority)**: ^0.7.0
- **[clsx](https://www.npmjs.com/package/clsx)**: ^2.1.1
- **[framer-motion](https://www.npmjs.com/package/framer-motion)**: ^12.23.12
- **[gsap](https://www.npmjs.com/package/gsap)**: ^3.13.0
- **[immer](https://www.npmjs.com/package/immer)**: ^10.1.3
- **[lucide-react](https://www.npmjs.com/package/lucide-react)**: ^0.474.0
- **[next-themes](https://www.npmjs.com/package/next-themes)**: ^0.4.6
- **[next](https://www.npmjs.com/package/next)**: 15.5.2
- **[pixi.js](https://www.npmjs.com/package/pixi.js)**: ^8.12.0
- **[planck](https://www.npmjs.com/package/planck)**: ^1.4.2
- **[react-dom](https://www.npmjs.com/package/react-dom)**: 19.1.0
- **[react](https://www.npmjs.com/package/react)**: 19.1.0
- **[rot-js](https://www.npmjs.com/package/rot-js)**: ^2.2.1
- **[seedrandom](https://www.npmjs.com/package/seedrandom)**: ^3.0.5
- **[simplex-noise](https://www.npmjs.com/package/simplex-noise)**: ^4.0.3
- **[stats.js](https://www.npmjs.com/package/stats.js)**: ^0.17.0
- **[tailwind-merge](https://www.npmjs.com/package/tailwind-merge)**: ^2.6.0
- **[three-pathfinding](https://www.npmjs.com/package/three-pathfinding)**: ^1.3.0
- **[three](https://www.npmjs.com/package/three)**: ^0.180.0
- **[use-sound](https://www.npmjs.com/package/use-sound)**: ^5.0.0
- **[yuka](https://www.npmjs.com/package/yuka)**: ^0.7.8
- **[zustand](https://www.npmjs.com/package/zustand)**: ^5.0.8
