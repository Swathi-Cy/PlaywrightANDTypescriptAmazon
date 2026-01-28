// playwright.config.ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 5_000 },
  // workers:1,
  // // workers: process.env.CI ? 1 : 4,

  use: {
    browserName: 'chromium',
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
    baseURL: 'https://www.amazon.in'
  },

  projects: [
    { name: 'Chromium', use: { browserName: 'chromium' } , workers: 1},
    // { name: 'Firefox', use: { browserName: 'firefox' } },
    // { name: 'WebKit', use: { browserName: 'webkit' } }
  ],

  retries: 1
});
