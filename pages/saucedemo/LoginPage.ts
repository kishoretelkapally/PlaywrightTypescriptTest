import { Page, expect } from '@playwright/test';

export class SauceLoginPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    if (!username || !password) {
      throw new Error('Set SAUCEDEMO_USERNAME and SAUCEDEMO_PASSWORD in your .env file.');
    }

    await this.page.getByPlaceholder('Username').fill(username);
    await this.page.getByPlaceholder('Password').fill(password);
    await this.page.locator('[data-test="login-button"]').click();
    await expect(this.page).toHaveURL(/inventory\.html/);
  }
}
