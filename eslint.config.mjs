import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],
  },
  // TypeScript and JavaScript linting
  ...compat.extends("@typescript-eslint/recommended"),
  // Vitest linting
  ...compat.extends("plugin:vitest/recommended"),
  {
    files: ["**/*.test.ts", "**/*.test.tsx", "**/*.spec.ts", "**/*.spec.tsx"],
    env: {
      "vitest/globals": true,
    },
    plugins: ["vitest"],
    rules: {
      "vitest/expect-expect": "off",
    },
  },
];

export default eslintConfig;
