import { default as globals } from "globals";
import { default as js } from "@eslint/js";
import { oneComponentPerFile } from "./eslint/one-component-per-file.mjs";
import { default as prettier } from "eslint-config-prettier/flat";
import { default as tseslint } from "typescript-eslint";
import { defineConfig, globalIgnores } from "eslint/config";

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
  {
    files: ["src/**/*.tsx"],
    plugins: {
      local: { rules: { "one-component-per-file": oneComponentPerFile } },
    },
    rules: { "local/one-component-per-file": "error" },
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
      ],
    },
  },
);
