import { defineConfig, devices } from "@playwright/test";

const port = 3100;
const existingServer = process.env.PLAYWRIGHT_TEST_BASE_URL;

// Tests run against the production server, so run `bun run build` first (CI does).
// Set PLAYWRIGHT_TEST_BASE_URL to run against an existing local server.
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: existingServer || `http://127.0.0.1:${port}`,
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "mobile",
      use: { ...devices["Pixel 7"] },
    },
  ],
  webServer: existingServer
    ? undefined
    : {
        command: `bun run start --port ${port}`,
        url: `http://127.0.0.1:${port}`,
        reuseExistingServer: !process.env.CI,
      },
});
