  import { Page, Locator } from '@playwright/test';
  import { dragSliderToValue } from '../utils/slider';
  export class HomePage { 
    readonly page: Page; 
    readonly searchBox: Locator; 
    readonly searchButton: Locator; 
    readonly pricePicker:Locator; 
    readonly brandCheck:Locator; 
    readonly priceSlider:Locator; 
    constructor(page: Page) 

    { 
      this.page = page; 
      this.searchBox = page.locator('#twotabsearchtextbox'); 
      this.searchButton = page.locator('#nav-search-submit-button'); 
      this.pricePicker=page.getByText("Up to ₹"); 
      this.brandCheck=page.locator('//*[@id="p_123/237204"]//input'); 
      this.priceSlider=page.locator('//*[@id="p_36/range-slider_slider-item_upper-bound-slider"]'); 
    } 
      async navigate() 
      { await this.page.goto('/'); } 

      async searchProduct(product: string) 
      { await this.searchBox.fill(product); 
        await this.searchButton.click();
      } 
      async applyFilters() 
      {

      await this.brandCheck.scrollIntoViewIfNeeded();

  if (!(await this.brandCheck.isChecked())) {
    await this.brandCheck.check({ force: true });
    console.log('Brand filter applied');

    
    await this.page.waitForSelector(
      '[data-component-type="s-search-result"]',
      { timeout: 15000 }
    );

   
    await this.page.waitForTimeout(1000);
  }

 
  await this.priceSlider.scrollIntoViewIfNeeded();

  await dragSliderToValue(this.page, this.priceSlider, 22, 189);
  console.log('Price filter applied');

  
  await this.page.waitForSelector(
    '[data-component-type="s-search-result"]',
    { timeout: 15000 }
  );

  await this.page.waitForTimeout(1000);
}
} 