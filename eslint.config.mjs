import { default as js } from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import { default as prettier } from "eslint-config-prettier/flat";
import { default as globals } from "globals";
import { default as tseslint } from "typescript-eslint";
export default defineConfig(
  globalIgnores(["dist/**", "coverage/**", ".next/**", ".idea/**", ".vscode/**"]),
  {
    files: ["**/*.{js,mjs,cjs}"],
    extends: [js.configs.recommended],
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
);
