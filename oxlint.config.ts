import cloudflare from "@cloudflare/oxlint-config";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [cloudflare],
  env: cloudflare.env,
  ignorePatterns: [...cloudflare.ignorePatterns, "**/env.d.ts"],
  // Keep the starter's React and accessibility checks.
  categories: { correctness: "error" },
  overrides: [
    {
      files: ["src/server.ts"],
      // These calls go to Workers Logs.
      rules: { "no-console": ["error", { allow: ["log", "warn", "error"] }] }
    }
  ]
});
