const { defineConfig, devices } = require('@playwright/test');
require('dotenv').config();

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: process.env.BASE_URL || 'https://practicesoftwaretesting.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    // Logs in once and saves auth state for UI tests
    {
      name: 'setup',
      testMatch: /auth\.setup\.js/,
    },
    {
      name: 'api',
      testMatch: /tests\/api\/.*\.spec\.js/,
    },
    {
      name: 'chromium',
      testMatch: /tests\/ui\/.*\.spec\.js/,
      use: {
        ...devices['Desktop Chrome'],
        // storageState: 'playwright/.auth/user.json',
      },
      // dependencies: ['setup'],
    },
    {
      name: 'firefox',
      testMatch: /tests\/ui\/.*\.spec\.js/,
      use: {
        ...devices['Desktop Firefox'],
        // storageState: 'playwright/.auth/user.json',
      },
      // dependencies: ['setup'],
    },
    {
      name: 'webkit',
      testMatch: /tests\/ui\/.*\.spec\.js/,
      use: {
        ...devices['Desktop Safari'],
        // storageState: 'playwright/.auth/user.json',
      },
      // dependencies: ['setup'],
    },
  ],
});
