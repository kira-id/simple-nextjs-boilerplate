// Stylelint configuration tailored for Tailwind CSS v4 and plain CSS
// See: https://github.com/stylelint/stylelint and https://github.com/tailwindlabs/stylelint-config-tailwindcss
module.exports = {
  extends: [
    "stylelint-config-standard",
    "stylelint-config-tailwindcss",
  ],
  ignoreFiles: [
    "**/node_modules/**",
    "**/.next/**",
    "**/out/**",
    "**/build/**",
    "**/.turbo/**",
    "**/coverage/**",
  ],
  rules: {
    // Allow Tailwind's at-rules and custom properties usage
    "at-rule-no-unknown": null,
    "no-empty-source": null,
  },
};

