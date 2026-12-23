import { test } from '@playwright/test';
import { sauceUser, sauceCustomer, products } from '../../config/test-data';
import { SauceLoginPage } from '../../pages/saucedemo/LoginPage';
import { SauceProductsPage } from '../../pages/saucedemo/ProductsPage';
import { SauceCheckoutPage } from '../../pages/saucedemo/CheckoutPage';
import { addProductToCart, navigateToCart } from '../../utils/cart.helper';
import { runSauceCheckout } from '../../utils/checkout.helper';

test('SauceDemo: add product and complete checkout', async ({ page }) => {
  const login = new SauceLoginPage(page);
  const productsPage = new SauceProductsPage(page);
  const checkout = new SauceCheckoutPage(page);

  await login.open();
  await login.login(sauceUser.username, sauceUser.password);
  await addProductToCart(productsPage, products.sauce);
  await navigateToCart(productsPage);
  await runSauceCheckout(checkout, sauceCustomer);
});
