import { Page, expect } from '@playwright/test';

export interface SauceCustomer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export class SauceCheckoutPage {
  constructor(private readonly page: Page) {}

  async startCheckout() {
    await this.page.getByRole('button', { name: 'Checkout' }).click();
    await expect(this.page).toHaveURL(/checkout-step-one\.html/);
  }

  async enterCustomerDetails(customer: SauceCustomer) {
    await this.page.getByPlaceholder('First Name').fill(customer.firstName);
    await this.page.getByPlaceholder('Last Name').fill(customer.lastName);
    await this.page.getByPlaceholder('Zip/Postal Code').fill(customer.postalCode);
    await this.page.getByRole('button', { name: 'Continue' }).click();
    await expect(this.page).toHaveURL(/checkout-step-two\.html/);
  }

  async finishOrder() {
    await this.page.getByRole('button', { name: 'Finish' }).click();
    await expect(this.page.locator('.complete-header'))
      .toHaveText('Thank you for your order!');
  }
}
