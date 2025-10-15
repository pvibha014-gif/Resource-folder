import { defineConfig } from "eslint/config";
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import prettier from "eslint-plugin-prettier";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: "module",
    },
    plugins: {
      // plugins: ["js/prettier"] - older eslint versions
      prettier: prettier,
    },
    rules: {
      "prettier/prettier": "error",
      semi: ["error", "always"],
    },
    ...js.configs.recommended,
  },
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parser: tseslint.parser,
      ecmaVersion: 2020,
      sourceType: "module",
    },
    plugins: {
      prettier: prettier,
    },
    rules: {
      "prettier/prettier": "error",
      semi: ["error", "always"],
    },
    linterOptions: {
      reportUnusedDisableDirectives: true,
      //teslint.congifs.recommended = ["", " "]
    },
  },
]);
