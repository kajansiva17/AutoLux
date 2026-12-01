import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:4173/',
    trace: 'on-first-retry',
    channel: 'chrome',
    launchOptions: { args: ['--enable-unsafe-swiftshader'] },
  },
  webServer: process.env.PLAYWRIGHT_LIVE === '1' ? undefined : {
    command: 'npm run preview -- --host 127.0.0.1',
    url: process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:4173/',
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['iPhone 13'], browserName: 'chromium', channel: 'chrome' } },
  ],
});
