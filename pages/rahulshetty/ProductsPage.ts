import { Page, expect } from '@playwright/test';

export class RahulProductsPage {
  constructor(private readonly page: Page) {}

  async addProduct(productName: string) {
    const product = this.page.locator('.card-body')
      .filter({ has: this.page.getByText(productName, { exact: true }) });
    await expect(product).toHaveCount(1);

  // Add product
    await product.getByRole('button', { name: /add to cart/i }).click();
   
  }

  async openCart() {
    await expect(this.page.locator('.ngx-spinner-overlay')).toBeHidden();
    await this.page.locator('[routerlink="/dashboard/cart"]').click();
    await expect(this.page).toHaveURL(/cart/);
  }

  async verifyProductInCart(productName: string) {
 const cartProduct = this.page.locator('.cart')
      .getByText(productName, { exact: true });

    await expect(cartProduct).toBeVisible();
}
}