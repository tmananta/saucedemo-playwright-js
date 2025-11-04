class CheckoutCompletePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.completeHeader = page.locator('.complete-header');
    this.completeText = page.locator('.complete-text');
  }

  async getCompleteText() {
    return (await this.completeHeader.textContent()).trim();
  }
}

module.exports = { CheckoutCompletePage };
