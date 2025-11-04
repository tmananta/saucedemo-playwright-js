const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/login.page');
const { ProductsPage } = require('../pages/products.page');
const { CartPage } = require('../pages/cart.page');
const { CheckoutPage } = require('../pages/checkout.page');
const { CheckoutOverviewPage } = require('../pages/checkout-overview.page');
const { CheckoutCompletePage } = require('../pages/checkout-complete.page');

// This single test runs the three scenarios in sequence (Q1 -> Q2 -> Q3)
test('Sequential run: Q1, Q2, Q3', async ({ page }) => {
  // Q1: locked_out_user
  const login = new LoginPage(page);
  const products = new ProductsPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);
  const overview = new CheckoutOverviewPage(page);
  const complete = new CheckoutCompletePage(page);

  await login.goto();
  await login.login('locked_out_user');
  // Expect an error but continue the sequence
  await expect(login.errorContainer).toBeVisible();

  // Q2: standard_user purchase
  await login.goto();
  await login.login('standard_user');
  await products.resetAppStateFromMenu();
  await products.addFirstNItems(3);
  await products.goToCart();
  const cartNames = await cart.getCartItemNames();
  await cart.proceedToCheckout();
  await checkout.fillInformation('Seq', 'Runner', '30003');
  const overviewNames = await overview.getItemNames();
  expect(overviewNames).toEqual(expect.arrayContaining(cartNames));
  const prices = await overview.getItemPrices();
  const sums = prices.reduce((a,b) => a + b, 0);
  const { subtotal, tax, total } = await overview.getSubtotalTaxTotal();
  expect(Math.abs(sums - subtotal)).toBeLessThan(0.01);
  expect(Math.abs(subtotal + tax - total)).toBeLessThan(0.01);
  await overview.finishPurchase();
  await expect(complete.completeHeader).toBeVisible();
  await products.resetAppStateFromMenu();
  await products.logoutFromMenu();

  // Q3: performance_glitch_user
  await login.goto();
  await login.login('performance_glitch_user');
  await products.resetAppStateFromMenu();
  await products.sortBy('za');
  await products.addItemByIndex(0);
  await products.goToCart();
  const cartNames3 = await cart.getCartItemNames();
  await cart.proceedToCheckout();
  await checkout.fillInformation('Seq', 'Perf', '40004');
  const overviewNames3 = await overview.getItemNames();
  expect(overviewNames3).toEqual(expect.arrayContaining(cartNames3));
  const prices3 = await overview.getItemPrices();
  const sums3 = prices3.reduce((a,b) => a + b, 0);
  const totals3 = await overview.getSubtotalTaxTotal();
  expect(Math.abs(sums3 - totals3.subtotal)).toBeLessThan(0.01);
  expect(Math.abs(totals3.subtotal + totals3.tax - totals3.total)).toBeLessThan(0.01);
  await overview.finishPurchase();
  await expect(complete.completeHeader).toBeVisible();
  await products.resetAppStateFromMenu();
  await products.logoutFromMenu();
});
