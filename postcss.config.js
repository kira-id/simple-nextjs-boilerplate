// PostCSS configuration for Next.js + Tailwind CSS v4
// Uses the official Tailwind PostCSS plugin and Autoprefixer.

module.exports = {
  plugins: {
    // Point Tailwind to the relocated config inside `src/`
    "@tailwindcss/postcss": { config: "./src/tailwind.config.mjs" },
    autoprefixer: {},
  },
};
