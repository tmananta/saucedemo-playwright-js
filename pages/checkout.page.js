class CheckoutPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.firstName = page.locator('#first-name');
    this.lastName = page.locator('#last-name');
    this.postal = page.locator('#postal-code');
    this.continueBtn = page.locator('#continue');
  }

  async fillInformation(first = 'Test', last = 'User', postal = '12345') {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.postal.fill(postal);
    await this.continueBtn.click();
  }
}

module.exports = { CheckoutPage };
