class CartPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.checkoutBtn = page.locator('[data-test="checkout"]');
    this.cartItems = page.locator('.cart_item');
  }

  async getCartItemNames() {
    const names = [];
    const count = await this.cartItems.count();
    for (let i = 0; i < count; i++) {
      const n = await this.cartItems.nth(i).locator('.inventory_item_name').textContent();
      names.push(n.trim());
    }
    return names;
  }

  async proceedToCheckout() {
    await this.checkoutBtn.click();
  }
}

module.exports = { CartPage };
