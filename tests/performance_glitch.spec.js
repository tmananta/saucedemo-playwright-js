const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/login.page');
const { ProductsPage } = require('../pages/products.page');
const { CartPage } = require('../pages/cart.page');
const { CheckoutPage } = require('../pages/checkout.page');
const { CheckoutOverviewPage } = require('../pages/checkout-overview.page');
const { CheckoutCompletePage } = require('../pages/checkout-complete.page');

test('Q3 - performance_glitch_user filter Z->A and purchase first product', async ({ page }) => {
  const login = new LoginPage(page);
  const products = new ProductsPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);
  const overview = new CheckoutOverviewPage(page);
  const complete = new CheckoutCompletePage(page);

  await login.goto();
  await login.login('performance_glitch_user');

  // reset app state
  await products.resetAppStateFromMenu();

  // sort Z to A and add first product
  await products.sortBy('za');
  await products.addItemByIndex(0);

  // go to cart and proceed
  await products.goToCart();
  const cartNames = await cart.getCartItemNames();
  expect(cartNames.length).toBeGreaterThanOrEqual(1);

  await cart.proceedToCheckout();
  await checkout.fillInformation('Perf', 'User', '20002');

  // verify overview names and totals
  const overviewNames = await overview.getItemNames();
  expect(overviewNames).toEqual(expect.arrayContaining(cartNames));

  const prices = await overview.getItemPrices();
  const { subtotal, tax, total } = await overview.getSubtotalTaxTotal();
  const sumPrices = prices.reduce((a,b) => a + b, 0);
  expect(Math.abs(sumPrices - subtotal)).toBeLessThan(0.01);
  expect(Math.abs(subtotal + tax - total)).toBeLessThan(0.01);

  // finish purchase
  await overview.finishPurchase();
  await expect(complete.completeHeader).toBeVisible();
  const completeTxt = await complete.getCompleteText();
  expect(completeTxt.toLowerCase()).toContain('thank you');

  // reset app state and logout
  await products.resetAppStateFromMenu();
  await products.logoutFromMenu();
});
