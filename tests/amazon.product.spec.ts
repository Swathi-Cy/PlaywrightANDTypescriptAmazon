// amazon.product.spec.ts
import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/Homepage';
import { SearchResultsPage } from '../Pages/SearchResultsPage';
import { ProductPage } from '../Pages/ProductPage';


test.describe('Amazon Search Tests', () => {
test('Open first product and verify title', async ({ page }) => {
  const home = new HomePage(page);
  const results = new SearchResultsPage(page);

  await home.navigate();
  await home.searchProduct('Samsung Galaxy');

  const productTab = await results.openFirstProduct();
  const product = new ProductPage(productTab);

  await product.verifyProductTitle();
})




});
