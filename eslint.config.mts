import globals from "globals";
import pluginJs from "@eslint/js";
import tseslint from "typescript-eslint";
// ১. Prettier প্লাগইন ইমপোর্ট করুন
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";

/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    ignores: ["node_modules", "dist", "build"],
  },
  {
    files: ["**/*.{js,mjs,cjs,ts}"],
    languageOptions: { 
      globals: { 
        ...globals.browser, 
        ...globals.node 
      } 
    },
  },

  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  
  eslintPluginPrettierRecommended,

  {
    rules: {
      "no-unused-vars": "error",
      "no-undef": "error",
      "no-unused-expressions": "error",
      "prefer-const": "error",
      "no-console": "warn", 
      "@typescript-eslint/no-require-imports": "error",
      "prettier/prettier": ["error", { "endOfLine": "auto" }],
    },
  },
];