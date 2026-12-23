import {test,expect} from './fixtures'
import {countries} from '../../config/country-list'
import {rahulUser, products} from '../../config/test-data'
import { RahulLoginPage } from '../../pages/rahulshetty/LoginPage'
import { RahulProductsPage } from '../../pages/rahulshetty/ProductsPage'
import { RahulCheckoutPage } from '../../pages/rahulshetty/CheckoutPage'
import { addProductToCart } from '../../utils/cart.helper'
import { runRahulCheckout } from '../../utils/checkout.helper'

// Prevents background service workers from stalling context.close()
test.use({ serviceWorkers: 'block' });

test('Experiment with Countries list using each locator strategy', async ({page}) => {
    expect(countries).toHaveLength(6);

    const login = new RahulLoginPage(page);
    const productsPage = new RahulProductsPage(page);
    const checkout = new RahulCheckoutPage(page);

    await login.open();
    await expect(page.getByRole('button', { name: 'Sign Out' })).toBeVisible();
    await addProductToCart(productsPage, products.rahul);
    await productsPage.openCart();
    await productsPage.verifyProductInCart('ZARA COAT 3');

    const countrySelections = countries.map((country, index) => ({
        country: country.trim(),
        strategy: index + 1
    }));
    await runRahulCheckout(checkout, countrySelections);

    // Best Practice: Keep final assertions visible in the test body
  await expect(page.getByRole('heading', { name: 'Thankyou for the order.' })).toBeVisible();
})