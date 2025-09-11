# Project Conventions

> These conventions are generated from @modules/configs.
> Use pnpm.

## Core Values (Mandatory)
- Use App Router (app directory) instead of Pages Router (pages directory)
- Do not use Supabase admin, use client only, with credentials of NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY in the .env file.
- **Expressive modern UI/UX**: The design should be clean, modern, and visually appealing, utilizing contemporary UI/UX principles.
- **Minimize pages**: Make as if it is a single page application, only make routing if necessary.
- **Hyperlinks-oriented**: Use hyperlinks to connect related content and provide easy navigation.
- **Maximize the use of libraries**: Use as many libraries as possible to make the code more efficient and effective.
- Always put sql files in the @sql folder.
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

- **[@pixi/react](https://www.npmjs.com/package/@pixi/react)**: ^0.3.2
- **[@react-three/drei](https://www.npmjs.com/package/@react-three/drei)**: ^10.7.5
- **[@react-three/fiber](https://www.npmjs.com/package/@react-three/fiber)**: ^9.3.0
- **[@react-three/rapier](https://www.npmjs.com/package/@react-three/rapier)**: ^0.11.5
- **[@supabase/ssr](https://www.npmjs.com/package/@supabase/ssr)**: ^0.7.0
- **[@supabase/supabase-js](https://www.npmjs.com/package/@supabase/supabase-js)**: ^2.57.4
- **[@tanstack/react-query](https://www.npmjs.com/package/@tanstack/react-query)**: ^5.87.1
- **[astar-typescript](https://www.npmjs.com/package/astar-typescript)**: ^2.0.1
- **[class-variance-authority](https://www.npmjs.com/package/class-variance-authority)**: ^0.7.0
- **[clsx](https://www.npmjs.com/package/clsx)**: ^2.1.1
- **[framer-motion](https://www.npmjs.com/package/framer-motion)**: ^12.23.12
- **[gsap](https://www.npmjs.com/package/gsap)**: ^3.13.0
- **[immer](https://www.npmjs.com/package/immer)**: ^10.1.3
- **[lucide-react](https://www.npmjs.com/package/lucide-react)**: ^0.474.0
- **[next-themes](https://www.npmjs.com/package/next-themes)**: ^0.4.6
- **[next](https://www.npmjs.com/package/next)**: 15.5.2
- **[pixi.js](https://www.npmjs.com/package/pixi.js)**: ^8.12.0
- **[planck.js](https://www.npmjs.com/package/planck.js)**: ^0.3.28
- **[react-dom](https://www.npmjs.com/package/react-dom)**: 19.1.0
- **[react](https://www.npmjs.com/package/react)**: 19.1.0
- **[rot-js](https://www.npmjs.com/package/rot-js)**: ^2.2.1
- **[seedrandom](https://www.npmjs.com/package/seedrandom)**: ^3.0.5
- **[simplex-noise](https://www.npmjs.com/package/simplex-noise)**: ^4.0.3
- **[stats.js](https://www.npmjs.com/package/stats.js)**: ^0.17.0
- **[tailwind-merge](https://www.npmjs.com/package/tailwind-merge)**: ^2.6.0
- **[tailwindcss-animate](https://www.npmjs.com/package/tailwindcss-animate)**: ^1.0.7
- **[three-pathfinding](https://www.npmjs.com/package/three-pathfinding)**: ^1.3.0
- **[three](https://www.npmjs.com/package/three)**: ^0.180.0
- **[use-sound](https://www.npmjs.com/package/use-sound)**: ^5.0.0
- **[yuka](https://www.npmjs.com/package/yuka)**: ^0.7.8
- **[zustand](https://www.npmjs.com/package/zustand)**: ^5.0.8

## Development Dependencies

- **[@eslint/eslintrc](https://www.npmjs.com/package/@eslint/eslintrc)**: ^3
- **[@tailwindcss/postcss](https://www.npmjs.com/package/@tailwindcss/postcss)**: ^4
- **[@types/node](https://www.npmjs.com/package/@types/node)**: ^20
- **[@types/planck](https://www.npmjs.com/package/@types/planck)**: ^0.3.22
- **[@types/react-dom](https://www.npmjs.com/package/@types/react-dom)**: ^19
- **[@types/react](https://www.npmjs.com/package/@types/react)**: ^19
- **[@types/three](https://www.npmjs.com/package/@types/three)**: ^0.180.0
- **[@typescript-eslint/eslint-plugin](https://www.npmjs.com/package/@typescript-eslint/eslint-plugin)**: ^8.22.0
- **[@typescript-eslint/parser](https://www.npmjs.com/package/@typescript-eslint/parser)**: ^8.22.0
- **[@vitest/coverage-v8](https://www.npmjs.com/package/@vitest/coverage-v8)**: ^3.0.4
- **[@vitest/eslint-plugin](https://www.npmjs.com/package/@vitest/eslint-plugin)**: ^1.1.25
- **[@vitest/ui](https://www.npmjs.com/package/@vitest/ui)**: ^3.0.4
- **[autoprefixer](https://www.npmjs.com/package/autoprefixer)**: ^10
- **[eslint-config-next](https://www.npmjs.com/package/eslint-config-next)**: 15.5.2
- **[eslint](https://www.npmjs.com/package/eslint)**: ^9
- **[jsdom](https://www.npmjs.com/package/jsdom)**: ^26.0.0
- **[postcss](https://www.npmjs.com/package/postcss)**: ^8
- **[tailwindcss](https://www.npmjs.com/package/tailwindcss)**: ^4
- **[tsx](https://www.npmjs.com/package/tsx)**: ^4.19.2
- **[typescript](https://www.npmjs.com/package/typescript)**: ^5
- **[vitest](https://www.npmjs.com/package/vitest)**: ^3.0.4

