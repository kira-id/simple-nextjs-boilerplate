# Project Conventions

## Package Manager
We use **pnpm** as the package manager.

## Core Technologies
- **Next.js 15.5.2** - React framework
- **React 19.1.0** - UI library
- **TypeScript 5** - Typed JavaScript
- **Tailwind CSS 4** - Utility-first CSS framework
- **Supabase 2.x** - Backend-as-a-Service (database, auth, storage)

## UI Libraries
- **next-themes** - Theme provider for Next.js
- **lucide-react** - Simple SVG icons
- **tailwindcss-animate** - Animation utilities

## State & Data
- **Zustand** - Lightweight state management
- **TanStack Query** - Server state management
- **Immer** - Immutable state updates5

### Usage
1. Use provided React hooks for client-side operations
2. Use utility functions for complex operations
3. Handle errors appropriately
4. Follow security best practices

## Link Accessibility
All links should be directly or indirectly accessible from the main page ( @src/app/page.tsx ) for good navigation and discoverability.
