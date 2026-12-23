import { Page, expect } from '@playwright/test';

export class SauceProductsPage {
  constructor(private readonly page: Page) {}

  async addProduct(productName: string) {
    const product = this.page.locator('.inventory_item')
      .filter({ has: this.page.getByText(productName, { exact: true }) });
    await expect(product).toHaveCount(1);
    await product.getByRole('button', { name: 'Add to cart' }).click();
  }

  async openCart() {
    await this.page.locator('.shopping_cart_link').click();
    await expect(this.page).toHaveURL(/cart\.html/);
  }
}
