import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end tests for the Blush Hour demo.
 *
 * Runs against a production build, served on its own port and built into its
 * own folder (.next-test), so a test run never disturbs a dev server that is
 * already running on .next.
 *
 *   npm run test:e2e
 */
const PORT = 3130;
const BASE_URL = `http://127.0.0.1:${PORT}`;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  // Two at a time: more browsers than that swamp one laptop and the server,
  // and pages then time out for reasons that have nothing to do with the site.
  workers: 2,
  timeout: 60_000,
  reporter: [["list"]],
  use: {
    baseURL: BASE_URL,
    trace: "on-first-retry",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    // PW_NO_FIREFOX=1 skips Firefox on machines where it cannot start (the
    // development laptop's antivirus blocks the test copy of firefox.exe).
    ...(process.env.PW_NO_FIREFOX === "1" ? [] : [{ name: "firefox", use: { ...devices["Desktop Firefox"] } }]),
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `npm run build && npm run start -- --port ${PORT}`,
    url: BASE_URL,
    reuseExistingServer: false,
    timeout: 240_000,
    env: { NEXT_DIST_DIR: ".next-test" },
  },
});
