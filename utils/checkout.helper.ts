export async function runSauceCheckout(
  checkoutPage: {
    startCheckout(): Promise<void>;
    enterCustomerDetails(customer: { firstName: string; lastName: string; postalCode: string }): Promise<void>;
    finishOrder(): Promise<void>;
  },
  customer: { firstName: string; lastName: string; postalCode: string }
) {
  await checkoutPage.startCheckout();
  await checkoutPage.enterCustomerDetails(customer);
  await checkoutPage.finishOrder();
}

export async function runRahulCheckout(
  checkoutPage: {
    startCheckout(): Promise<void>;
    enterCheckoutDetails(country: string,strategy?: number): Promise<void>;
    placeOrder(): Promise<void>;
  },
  country: string | Array<{ country: string; strategy: number }>,
  strategy?:number
) {
  await checkoutPage.startCheckout();

  const selections = typeof country === 'string'
    ? [{ country, strategy }]
    : country;

  for (const selection of selections) {
    await checkoutPage.enterCheckoutDetails(selection.country, selection.strategy);
  }

  await checkoutPage.placeOrder();
}
