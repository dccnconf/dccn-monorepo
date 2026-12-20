import { default as globals } from "globals";
import { default as js } from "@eslint/js";
import { default as prettier } from "eslint-config-prettier/flat";
import { default as react } from "eslint-plugin-react";
import { default as tseslint } from "typescript-eslint";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig(
  globalIgnores([
    "dist/**",
    "coverage/**",
    ".next/**",
    ".idea/**",
    ".vscode/**",
    ".playwright-browsers/**",
    "playwright-report/**",
    "test-results/**",
  ]),
  {
    files: ["**/*.{js,mjs,cjs}"],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
  },
  {
    files: ["tests/**/*.ts", "playwright.config.ts"],
    extends: [tseslint.configs.recommended],
    languageOptions: { globals: globals.node },
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    extends: [js.configs.recommended, tseslint.configs.strictTypeChecked],
    languageOptions: {
      globals: { ...globals.node, ...globals.browser },
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      "@typescript-eslint/consistent-type-imports": ["error", { prefer: "type-imports" }],
      "@typescript-eslint/no-import-type-side-effects": "error",
    },
  },
  {
    linterOptions: {
      reportUnusedDisableDirectives: "error",
    },
  },
  prettier,
  {
    files: ["src/**/*.tsx"],
    plugins: { react },
    settings: { react: { version: "detect" } },
    rules: { "react/no-multi-comp": "error" },
  },
  {
    files: ["src/ui/*/components/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              regex: "^\\.\\./\\.\\./\\.\\./",
              message:
                'Use an alias ("@ui/...", "@shared/...") for imports that leave this component folder.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/ui/*/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              regex: "^\\.\\./",
              message:
                'Use an alias ("@ui/...", "@shared/...") for imports that leave this folder.',
            },
          ],
        },
      ],
    },
  },
  {
    rules: {
      "one-var": ["error", "never"],
      "sort-imports": [
        "error",
        {
          ignoreCase: true,
          allowSeparatedGroups: true,
          memberSyntaxSortOrder: ["none", "all", "single", "multiple"],
        },
      ],
      "padding-line-between-statements": [
        "error",
        { blankLine: "always", prev: "import", next: "*" },
        { blankLine: "any", prev: "import", next: "import" },
        { blankLine: "always", prev: "*", next: "return" },
      ],
    },
  },
);
