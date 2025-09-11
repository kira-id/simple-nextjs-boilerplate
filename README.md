This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Supabase Integration

This project is ready for Supabase integration with support for all Supabase features:

- **Database**: PostgreSQL database with type-safe queries
- **Authentication**: Email/password and OAuth authentication
- **Realtime**: Real-time data updates with WebSocket connections
- **Storage**: File storage with public and private access controls

### Setup

1. Create a Supabase project at [https://supabase.com](https://supabase.com)
2. Copy your project URL and API keys
3. Add them to your `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
```

### Usage

See `src/lib/supabase/README.md` for detailed usage instructions.

## Game Development Support

This project includes optional game development capabilities that can be enabled when needed:

- **2D Game Engines**: Phaser 3 for full-featured 2D games
- **3D Libraries**: Three.js with React integration
- **Physics Engines**: Matter.js for 2D physics
- **Audio Libraries**: Howler.js and Tone.js for sound
- **Animation Libraries**: GSAP and Framer Motion
- **Utilities**: Pathfinding, AI, procedural generation tools

### Enabling Game Development

To enable game development dependencies:

```bash
pnpm enable-gamedev
```

To disable game development dependencies:

```bash
pnpm disable-gamedev
```

### Managing Modules and Conventions

The project uses a modular system for managing dependencies and conventions:

- Core project conventions are always included in `CONVENTIONS.md`
- Additional module conventions are combined into `CONVENTIONS.md` when modules are enabled
- Qwen context files are automatically managed based on enabled modules

You can enable or disable modules as needed:

```bash
# Enable game development module
pnpm enable-gamedev

# Disable game development module
pnpm disable-gamedev

# Toggle game development conventions only (without dependencies)
pnpm toggle-qwen-gamedev
```

See `@instructions/module-management.md` for detailed usage instructions.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Leaderboard for Mini Game (Supabase)

The homepage mini-game can store scores in Supabase and render a top-10 leaderboard.

- Environment variables (see `.env.example`):
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY`

- Database setup: run `scripts/supabase_leaderboard.sql` in the Supabase SQL editor for your project.

- API routes exposed by this app:
  - `GET /api/leaderboard` → returns `{ entries: { id, player_name, score, created_at }[] }`
  - `POST /api/leaderboard` with JSON body `{ name: string, score: number }`

Row Level Security is enabled in the script with public read and insert policies (with input checks). Adjust to your security needs if you require auth.
