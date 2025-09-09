We are using pnpm as the package manager.

## Used Libraries and Frameworks

### Core
- **Next.js 15.5.2**: Full-stack React framework for production.
- **React 19.1.0**: UI library for building user interfaces.
- **TypeScript 5**: Superset of JavaScript with static typing.
- **Tailwind CSS 4**: Utility-first CSS framework.
- **Supabase 2.x**: Open source Firebase alternative providing database, authentication, realtime, and storage services.

### UI Utilities
- **next-themes 0.4.6**: Theme provider for Next.js.
- **clsx 2.1.1**: Utility for constructing className strings conditionally.
- **class-variance-authority 0.7.0**: Utility for class name management.
- **tailwind-merge 2.6.0**: Merge Tailwind CSS classes.
- **lucide-react 0.474.0**: Beautifully simple SVG icons.
- **tailwindcss-animate 1.0.7**: Animation utilities for Tailwind CSS.

### Data Fetching and State Management
- **Zustand 5.0.8**: Lightweight state management library.
- **Immer 10.1.3**: Library for working with immutable state.
- **TanStack Query (React Query) 5.x**: Powerful data fetching library for caching, synchronization, and background updates.
- **Supabase 2.x**: Open source Firebase alternative providing database, authentication, realtime, and storage services.

## Supabase Integration

### Project Structure
Supabase integration follows this structure:
```
src/
└── lib/
    └── supabase/
        ├── client.ts        # Supabase client configuration
        ├── database.types.ts # TypeScript types for Supabase database
        ├── hooks.ts         # React hooks for Supabase features
        ├── index.ts         # Main exports
        ├── server.ts        # Server-side Supabase client
        └── utils.ts         # Utility functions for all Supabase features
```

### Features
1. **Database**: PostgreSQL database with type-safe queries
2. **Authentication**: Email/password and OAuth authentication
3. **Realtime**: Real-time data updates with WebSocket connections
4. **Storage**: File storage with public and private access controls

### Environment Variables
The following environment variables are required:
- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase anonymous key
- `SUPABASE_SERVICE_ROLE_KEY`: Supabase service role key (for server-side operations)

### Usage Guidelines
1. Use the provided React hooks for client-side operations
2. Use utility functions for complex operations
3. Use the server client for server-side operations
4. Always handle errors appropriately
5. Follow security best practices for client-side vs server-side operations

## Link Accessibility Guideline

All links in the application should be directly or indirectly accessible from the main page (index.html). This ensures good navigation and discoverability for users and search engines.