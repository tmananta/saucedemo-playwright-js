const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/login.page');

test('Q1 - locked_out_user should see locked out error', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('locked_out_user');
  await expect(login.errorContainer).toBeVisible();
  const txt = await login.getErrorText();
  expect(txt.toLowerCase()).toContain('locked out');
});
