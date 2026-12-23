import { Page, expect, Locator } from '@playwright/test';

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export class RahulCheckoutPage {
  constructor(private readonly page: Page) { }

  async startCheckout() {
    await this.page.getByRole('button', { name: /checkout/i }).click();
    await expect(this.page).toHaveURL(/order|checkout|payment/i);
  }

  async enterCheckoutDetails(country: string, strategy: number) {
    const countryInput = this.page.locator(
      'input[placeholder="Select Country"]'
    );

    await countryInput.clear();

    // Type character by character
    await countryInput.pressSequentially(country, { delay: 150 });

    if (strategy !== undefined) {

      await this.selectCountry(country, strategy);

    }
    else {
      // Select country using chosen locator strategy
      // Wait for the typeahead suggestion
      const countryOption = this.page.locator('span')
        .filter({ hasText: new RegExp(`^\\s*${country}\\s*$`) })
        .filter({ has: this.page.locator('i.fa-search') });

      await expect(countryOption).toHaveCount(1);
      await countryOption.click();

    }
    // Verify selected country
    await expect(countryInput).toHaveValue(
      new RegExp(`^${escapeRegExp(country)}$`, 'i')
    );
  }

  async selectCountry(country: string, strategy: number) {

    const dropdown = this.page.locator('section.ta-results');
    let option: Locator;


    const escapedCountry = escapeRegExp(country);


    switch (strategy) {
      // Approach 1: CSS + hasText
      case 1:
        option = dropdown.locator('button.ta-item')
          .filter({ hasText: country });
        break;

      // Approach 2: getByText
      case 2:
        option = dropdown.getByText(country, { exact: true });
        break;

      // Approach 3: Regular Expression
      case 3:
        option = dropdown.locator('button.ta-item')
          .filter({ hasText: new RegExp(`${escapedCountry}\\s*$`, 'i') });
        break;

      // Approach 4: getByRole
      case 4:
        option = dropdown.getByRole('button', {
          name: new RegExp(`${escapedCountry}\\s*$`, 'i')
        });
        break;
      // Approach 5: Parent-child locator chaining
      case 5:
        option = dropdown.locator(`button.ta-item:has-text("${country}")`);
        break;
      // Approach 6: Nested element filtering
      case 6:
        option = dropdown.locator('button.ta-item').
          filter({
            has: this.page.locator('span').
              filter({ hasText: new RegExp(`^\\s*${escapedCountry}\\s*$`, 'i') })
          });
        break;
      default:
        throw new Error('Invalid locator strategy');

    }
    await expect(option).toHaveCount(1);
    await option.click();

  }

  async placeOrder() {
    await this.page.getByText('Place Order').click();
    await expect(this.page.getByText(/order.*placed|thank you/i)).toBeVisible();
  }
}
