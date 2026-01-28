import { Page, Locator, expect } from '@playwright/test';
import { log } from 'console';

export class ProductPage {
  private currentPincode!: string;
  readonly page: Page;
  readonly title: Locator;
  readonly addToCartButton: Locator;
  readonly buyNowButton:Locator;
  readonly pincodeInput:Locator;
  readonly updatePincodeInput:Locator;
  readonly applyPincodeButton:Locator;
  readonly inStockLabel:Locator;
  readonly deliveryDateLabel:Locator;
  readonly updatedPincodeLabel:Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('//span[@id="productTitle"]');
    this.addToCartButton = page.locator('//*[@id="add-to-cart-button"]');
    this.buyNowButton=page.locator('//input[@id="buy-now-button"]');
    this.pincodeInput=page.locator(`(//*[contains(text(),"Delivering to")])[last()]`);
    this.updatePincodeInput=page.locator('//input[contains(@id,"UpdateInput")][1]');
    this.applyPincodeButton=page.locator('//span[contains(@id,"Update-announce")][last()]');
    this.inStockLabel=page.locator('//div[@id="availability"]//span');
    this.deliveryDateLabel=page.locator('//div[@id="deliveryBlockMessage"]');
    this.updatedPincodeLabel=page.locator('//*[@id="contextualIngressPtLabel_deliveryShortLine"]/span[2]');


  }

  async verifyProductTitle() {
    await expect(this.title).toBeVisible();
  }

  async addToCart() {
    await this.addToCartButton.click();
  }
  async buyNow() {
    await this.buyNowButton.click();
  }
  async changePincode(pincode: string )
  {
    this.currentPincode = pincode;
    await this.pincodeInput.isVisible();
    console.log("Pincode visible");
    await this.pincodeInput.click();
    await this.updatePincodeInput.fill('');
    await this.updatePincodeInput.fill(pincode);
    await this.applyPincodeButton.click();
    await this.page.waitForLoadState('domcontentloaded');

  }

  async InStockAndDeliveryDateVisibleWithNewPincode()
  {

    await expect(this.inStockLabel).toBeVisible();
    await expect(this.deliveryDateLabel).toContainText("FREE delivery");
    await expect(this.updatedPincodeLabel).toContainText(this.currentPincode);

  }
}
