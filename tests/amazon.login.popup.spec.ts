// amazon.login-popup.spec.ts
import { test, expect } from '@playwright/test';

test('Verify sign-in popup appears when accessing protected action', async ({ page }) => {
  await page.goto('/');

  await page.locator('#nav-link-accountList').click();

  await expect(page.locator('h1')).toContainText('Sign in');
});
