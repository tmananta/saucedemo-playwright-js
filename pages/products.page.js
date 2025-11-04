class ProductsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.menuBtn = page.locator('#react-burger-menu-btn');
    this.resetAppState = page.locator('#reset_sidebar_link');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.cartLink = page.locator('.shopping_cart_link');
    this.inventoryItems = page.locator('.inventory_item');
    this.sortSelect = page.locator('select[data-test="product_sort_container"]');
  }

  async openMenu() {
    await this.menuBtn.click();
  }

  async resetAppStateFromMenu() {
    await this.openMenu();
    await this.resetAppState.click();
    // close menu by clicking the menu button again (sometimes required)
    await this.page.locator('#react-burger-cross-btn').click().catch(() => {});
  }

  async logoutFromMenu() {
    await this.openMenu();
    await this.logoutLink.click();
  }

  async addFirstNItems(n = 1) {
    const count = await this.inventoryItems.count();
    const limit = Math.min(n, count);
    for (let i = 0; i < limit; i++) {
      const item = this.inventoryItems.nth(i);
      await item.locator('button:has-text("Add to cart")').click();
    }
  }

  async addItemByIndex(index = 0) {
    const item = this.inventoryItems.nth(index);
    await item.locator('button:has-text("Add to cart")').click();
  }

  async goToCart() {
    await this.cartLink.click();
  }

  async sortBy(value) {
    // value examples: 'za', 'az', 'lohi', 'hilo'
    await this.sortSelect.selectOption(value);
  }
}

module.exports = { ProductsPage };
