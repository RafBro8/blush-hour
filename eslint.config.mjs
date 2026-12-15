import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // The test build and test output (see playwright.config.ts).
    ".next-test/**",
    "test-results/**",
    "playwright-report/**",
    // The try-on engine, copied from node_modules (scripts/copy-tryon.mjs).
    "public/tryon/wasm/**",
  ]),
]);

export default eslintConfig;
