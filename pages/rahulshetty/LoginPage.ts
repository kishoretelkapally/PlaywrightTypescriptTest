import { Page, expect } from '@playwright/test';

export class RahulLoginPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('https://rahulshettyacademy.com/client');
    await expect(
            this.page.locator('#userEmail')
            .or(this.page.getByRole('button',{name: 'Sign Out'}))
        ).toBeVisible();
  }

  async login(email: string, password: string) {
    if (await this.page.getByRole('button', { name: 'Sign Out' }).isVisible()) {
      return;
    }

    if (!email || !password) {
      throw new Error('Set RAHUL_EMAIL and RAHUL_PASSWORD in your .env file.');
    }
    await this.page.locator('#userEmail').fill(email);
    await this.page.locator('#userPassword').fill(password);
    await this.page.locator('#login').click();
    await expect(this.page).toHaveURL(/dashboard/);
  }
}
