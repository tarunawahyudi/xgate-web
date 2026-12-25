import { defineConfig, devices } from "@playwright/test";

const PORT = 4173;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  reporter: [["list"]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "mobile", use: { ...devices["iPhone 13"], browserName: "chromium" } },
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
  ],
  // Menguji hasil `npm run build`. Resend dan Turnstile diganti tiruan (tests/mock-upstream.mjs),
  // jadi server lain di port ini tidak boleh dipakai: isi .env asli bisa mengirim email sungguhan.
  webServer: {
    command: `npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}/`,
    reuseExistingServer: false,
    env: {
      NODE_OPTIONS: "--import ./tests/mock-upstream.mjs",
      RESEND_API_KEY: "re_test",
      CONTACT_FROM_EMAIL: "XGATE <formulir@example.com>",
      CONTACT_TO_EMAIL: "satu@example.com, dua@example.com",
      TURNSTILE_SECRET_KEY: "test-secret",
    },
  },
});
