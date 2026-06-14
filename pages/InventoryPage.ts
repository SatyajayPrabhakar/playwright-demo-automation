import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  static cartLink(cartLink: any) {
      throw new Error('Method not implemented.');
  }
  readonly page: Page;
  readonly productsTitle: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productsTitle = page.getByText('Products');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async addItemToCart(itemName: string) {
    await this.page.locator(`[data-test="add-to-cart-${itemName}"]`).click();
  }

  async goToCart() {
    await this.cartLink.click();
  }
}