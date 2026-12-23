import { test, expect } from './fixtures';
import { rahulCheckout, products } from '../../config/test-data';
import { RahulLoginPage } from '../../pages/rahulshetty/LoginPage';
import { RahulProductsPage } from '../../pages/rahulshetty/ProductsPage';
import { RahulCheckoutPage } from '../../pages/rahulshetty/CheckoutPage';
import { addProductToCart, navigateToCart } from '../../utils/cart.helper';
import { runRahulCheckout } from '../../utils/checkout.helper';

// Prevents background service workers from stalling context.close()
test.use({ serviceWorkers: 'block' });

test('Rahul Shetty Academy: add product and complete checkout', async ({ page }) => {
  const login = new RahulLoginPage(page);
  const productsPage = new RahulProductsPage(page);
  const checkout = new RahulCheckoutPage(page);

  await login.open();
  await expect(page.getByRole('button', { name: 'Sign Out' })).toBeVisible();
  await addProductToCart(productsPage, products.rahul);
    // Open cart
  await productsPage.openCart();

  // Verify actual product in cart
  await productsPage.verifyProductInCart('ZARA COAT 3');
  //await navigateToCart(productsPage);
  await runRahulCheckout(checkout, rahulCheckout.country);
});


