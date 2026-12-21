import { defineConfig, devices } from "@playwright/test";
import { FAKE_SES_PASS, FAKE_SES_PORT, FAKE_SES_USER } from "./tests/fake-ses";

/**
 * End-to-end checks against a production build.
 *   npm run build && npm run test:e2e
 * Uses the locally installed Chrome (no browser download). LEADS_FILE=1 lets
 * the contact form deliver to .data/leads.jsonl so the success path is testable,
 * and the form's email goes to a fake SES on this machine (tests/fake-ses.ts),
 * never to AWS.
 */
const PORT = Number(process.env.E2E_PORT ?? 3219);

export default defineConfig({
  testDir: "./tests/e2e",
  globalSetup: "./tests/fake-ses.ts",
  fullyParallel: true,
  // Modest parallelism: scroll scenes and many Chrome instances are heavy on smaller machines.
  workers: 4,
  retries: 0,
  expect: { timeout: 10_000 },
  reporter: [["list"]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    channel: "chrome",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel: "chrome", viewport: { width: 1440, height: 900 } } },
    {
      name: "mobile-360",
      use: { ...devices["Pixel 5"], channel: "chrome", viewport: { width: 360, height: 780 } },
    },
  ],
  webServer: {
    command: `npx next start --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    env: {
      LEADS_FILE: "1",
      SES_SMTP_HOST: "127.0.0.1",
      SES_SMTP_PORT: String(FAKE_SES_PORT),
      SES_SMTP_USER: FAKE_SES_USER,
      SES_SMTP_PASS: FAKE_SES_PASS,
    },
    timeout: 60_000,
  },
});
