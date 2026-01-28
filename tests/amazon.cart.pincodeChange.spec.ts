import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/Homepage';
import { SearchResultsPage } from '../Pages/SearchResultsPage';
import { ProductPage } from '../Pages/ProductPage';
import {pincode} from '../test-data/zipcode.json';

test.describe('When the user changes the pincode before adding a product to the cart', () => {
    test('Verify that the delivery options update based on the new pincode', async ({ page }) => {
        const home = new HomePage(page);
        const results = new SearchResultsPage(page);
        await home.navigate();
        await home.searchProduct('Headphones');
        await home.applyFilters();
        const productTab = await results.openFirstProduct();
        const product = new ProductPage(productTab);
        await product.changePincode(pincode);
        await product.InStockAndDeliveryDateVisibleWithNewPincode();



       
    });
});