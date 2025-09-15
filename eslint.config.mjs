import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";
import pluginTs from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";

// Try to load Next's plugin directly to avoid FlatCompat overhead when available
let nextPlugin = null;
let nextCoreRules = {};
try {
  // eslint-disable-next-line n/no-unsupported-features/es-syntax
  nextPlugin =
    (await import("@next/eslint-plugin-next")).default ??
    (await import("@next/eslint-plugin-next"));
  // Many plugins expose legacy configs; grab the rules if present
  // Fallback to empty if structure differs
  // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
  nextCoreRules =
    (nextPlugin &&
      nextPlugin.configs &&
      (nextPlugin.configs["core-web-vitals"]?.rules || nextPlugin.configs.recommended?.rules)) ||
    {};
} catch {
  // Plugin not directly resolvable (e.g., hoisted under eslint-config-next). We'll fall back to FlatCompat below.
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  // Prefer native Next plugin rules if available; otherwise extend via FlatCompat
  ...(nextPlugin
    ? [
        {
          plugins: {
            "@next/next": nextPlugin,
          },
          rules: {
            ...nextCoreRules,
          },
        },
      ]
    : compat.extends("next/core-web-vitals", "next/typescript")),
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      ".turbo/**",
      "coverage/**",
      "next-env.d.ts",
      "**/*.d.ts",
      // Generated at build time; do not lint
      "src/lib/*.ts",
    ],
  },
  // TypeScript and JavaScript linting
  {
    // Restrict linting to the application source for speed
    files: ["src/**/*.{ts,tsx}"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        // Avoid type-aware linting for speed; rely on `tsc --noEmit` instead
        ecmaVersion: "latest",
        sourceType: "module",
      },
    },
    plugins: {
      "@typescript-eslint": pluginTs,
    },
    rules: {
      ...pluginTs.configs.recommended.rules,
    },
  },
  // Disallow importing server-only code into UI folders
  {
    files: [
      "src/components/**/*.{ts,tsx}",
      "src/features/**/ui/**/*.{ts,tsx}",
      "src/ui/**/*.{ts,tsx}",
    ],
    rules: {
      "no-restricted-imports": ["error", { patterns: ["@server/*"] }],
    },
  },
];

export default eslintConfig;
