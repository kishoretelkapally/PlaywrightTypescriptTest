/**
 * Shared orchestration helpers. Page-specific selectors remain inside POMs.
 */
export async function addProductToCart(
  productsPage: { addProduct(productName: string): Promise<void> },
  productName: string
) {
  await productsPage.addProduct(productName);
}

export async function navigateToCart(
  productsPage: { openCart(): Promise<void> }
) {
  await productsPage.openCart();
}
