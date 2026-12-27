import { defineConfig, devices } from "@playwright/test";
import base from "./playwright.config";

/**
 * Evidence run for review: screenshots of every concierge state on desktop and mobile, plus a video of the main flow.
 * Run after `npm run build:e2e`: `npx playwright test -c playwright.evidence.config.ts` (specs in tests/capture/). Output in evidence/ (git-ignored).
 */
export default defineConfig({
  ...base,
  testDir: "tests/capture",
  testMatch: /\.capture\.ts$/,
  outputDir: "evidence/runs",
  retries: 0,
  reporter: [["list"]],
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 }, video: { mode: "on", size: { width: 1440, height: 900 } } } },
    // The launch-kit captures (tests/capture/launch-kit.capture.ts) run at 1440 px and at a 500 px phone width instead.
    { name: "mobile", use: { ...devices["Pixel 7"], video: { mode: "on", size: { width: 412, height: 839 } } }, grepInvert: /@launch-kit/ },
    { name: "w500", use: { ...devices["Pixel 7"], viewport: { width: 500, height: 900 }, video: { mode: "on", size: { width: 500, height: 900 } } }, grep: /@launch-kit/ },
  ],
});
