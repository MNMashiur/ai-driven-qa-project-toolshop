const { test: setup, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const authFile = 'playwright/.auth/user.json';

setup('authenticate once and save storageState', async ({ page }) => {
  const email = process.env.TEST_USER_EMAIL;
  const password = process.env.TEST_USER_PASSWORD;
  if (!email || !password) {
    throw new Error('Set TEST_USER_EMAIL and TEST_USER_PASSWORD in your .env file');
  }

  fs.mkdirSync(path.dirname(authFile), { recursive: true });

  await page.goto('/auth/login');
  await page.locator('[data-test="email"]').fill(email);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-submit"]').click();

  await expect(page).toHaveURL(/\/account/);
  await page.context().storageState({ path: authFile });
});
