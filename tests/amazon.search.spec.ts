// amazon.search.spec.ts
import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/Homepage';

test.describe('Amazon Search Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Search for a product and verify results page', async ({ page }) => {
    const home = new HomePage(page);

    await home.searchProduct('iPhone');

    await expect(page).toHaveURL(/s\?/);
    await expect(page.locator('span.a-color-state')).toContainText('iPhone');
  });

});
