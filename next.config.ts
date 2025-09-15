import type { NextConfig } from "next";

// Configure basePath from environment, e.g.
//   NEXT_PUBLIC_BASE_PATH="/my-app" or "my-app"
// Empty or "/" disables basePath.
const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH || process.env.BASE_PATH || "";
let basePath: string | undefined = undefined;
if (rawBasePath && rawBasePath !== "/") {
  const withLeading = rawBasePath.startsWith("/") ? rawBasePath : `/${rawBasePath}`;
  basePath =
    withLeading.endsWith("/") && withLeading !== "/" ? withLeading.slice(0, -1) : withLeading;
}

const nextConfig: NextConfig = {
  basePath,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "**.vercel.app",
        pathname: "/**",
      },
    ],
  },
  allowedDevOrigins: ["*"], // TODO: tighten if you add middleware/CORS
};

export default nextConfig;
