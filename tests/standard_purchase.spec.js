const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/login.page');
const { ProductsPage } = require('../pages/products.page');
const { CartPage } = require('../pages/cart.page');
const { CheckoutPage } = require('../pages/checkout.page');
const { CheckoutOverviewPage } = require('../pages/checkout-overview.page');
const { CheckoutCompletePage } = require('../pages/checkout-complete.page');

test('Q2 - standard_user purchase 3 items flow', async ({ page }) => {
  const login = new LoginPage(page);
  const products = new ProductsPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);
  const overview = new CheckoutOverviewPage(page);
  const complete = new CheckoutCompletePage(page);

  await login.goto();
  await login.login('standard_user');

  // reset app state from menu
  await products.resetAppStateFromMenu();

  // add any three items
  await products.addFirstNItems(3);

  // go to cart and proceed to checkout
  await products.goToCart();
  const cartNames = await cart.getCartItemNames();
  expect(cartNames.length).toBeGreaterThanOrEqual(3);

  await cart.proceedToCheckout();
  await checkout.fillInformation('Auto', 'Tester', '10001');

  // verify product names in overview and totals
  const overviewNames = await overview.getItemNames();
  expect(overviewNames).toEqual(expect.arrayContaining(cartNames));

  const prices = await overview.getItemPrices();
  const { subtotal, tax, total } = await overview.getSubtotalTaxTotal();
  const sumPrices = prices.reduce((a,b) => a + b, 0);
  // subtotal displayed should match sum of item prices (allow tiny floating diff)
  expect(Math.abs(sumPrices - subtotal)).toBeLessThan(0.01);
  // total should be subtotal + tax
  expect(Math.abs(subtotal + tax - total)).toBeLessThan(0.01);

  // finish purchase and verify success message
  await overview.finishPurchase();
  await expect(complete.completeHeader).toBeVisible();
  const completeTxt = await complete.getCompleteText();
  expect(completeTxt.toLowerCase()).toContain('thank you');

  // reset app state and logout
  await products.resetAppStateFromMenu();
  await products.logoutFromMenu();
});
