import { Page, Locator } from '@playwright/test';

export class SearchResultsPage {
  readonly page: Page;
  readonly firstProduct: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstProduct = page.locator(
      '(//div[@data-component-type="s-search-result"   and not(.//span[normalize-space()="Sponsored" or normalize-space()="Ad"])]//img)[1]'
    ).first();
  }

  async openFirstProduct(): Promise<Page> {
  const context = this.page.context();

  const [newPage] = await Promise.all([
    context.waitForEvent('page').catch(() => null),
    this.firstProduct.waitFor({state: 'visible'}),
    this.firstProduct.click()
  ]);

  const activePage = newPage ?? this.page;

  // Wait until Amazon finishes all redirects
  await activePage.waitForLoadState('domcontentloaded');
  // await activePage.waitForLoadState('networkidle');

  return activePage;
}
}
