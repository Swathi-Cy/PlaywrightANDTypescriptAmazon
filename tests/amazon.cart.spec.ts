// amazon.cart.spec.ts
import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/Homepage';
import { SearchResultsPage } from '../Pages/SearchResultsPage';
import { ProductPage } from '../Pages/ProductPage';

test.describe('Amazon Cart Tests', () => {
test('Add product to cart and verify cart count', async ({ page }) => {
  const home = new HomePage(page);
  const results = new SearchResultsPage(page);

  await home.navigate();
  await home.searchProduct('Headphones');

  const productTab = await results.openFirstProduct();
  const product = new ProductPage(productTab);

  await product.addToCart();

  await expect(productTab.locator('#nav-cart-count'))
    .toHaveText(/1|2/); // cart count may vary
})

test("User tries to buy the product without adding to cart", async ({ page }) => {
  const home = new HomePage(page);
  const results = new SearchResultsPage(page);

  await home.navigate();
  await home.searchProduct('Laptop');

  const productTab = await results.openFirstProduct();
  const product = new ProductPage(productTab);

  await product.buyNow();

  await expect(productTab.locator('h1')).toContainText('Sign in');

})




});
