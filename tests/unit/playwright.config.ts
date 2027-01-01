import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: ".",
  testMatch: "**/*.test.ts",
  forbidOnly: !!process.env.CI,
  reporter: "list",
});
