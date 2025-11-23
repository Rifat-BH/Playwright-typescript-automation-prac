// playwright.config.ts
import { PlaywrightTestConfig } from '@playwright/test';

const config: PlaywrightTestConfig = {
  testDir: './tests', // folder containing tests
  timeout: 30000, // 30 seconds per test
  expect: { timeout: 5000 }, // 5 seconds for expect assertions
  fullyParallel: true,
  forbidOnly: !!process.env.CI, // prevent accidental 'test.only' in CI
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['list'], // console report
    ['allure-playwright'], // Allure reporter
  ],
  use: {
    headless: true,
    viewport: { width: 1280, height: 720 },
    actionTimeout: 0,
    ignoreHTTPSErrors: true,
    // baseURL: process.env.BASE_URL ?? 'https://the-internet.herokuapp.com', // override with env
    baseURL: process.env.BASE_URL ?? 'https://the-internet.herokuapp.com', // override with env

    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
    launchOptions: {
      slowMo: 1000, // <-- slow down browser actions by 1s
    },
  },
};

export default config;
