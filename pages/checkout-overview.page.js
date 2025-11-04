class CheckoutOverviewPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.finishBtn = page.locator('#finish');
    this.itemNames = page.locator('.inventory_item_name');
    this.itemPrices = page.locator('.inventory_item_price');
    this.subtotalLabel = page.locator('.summary_subtotal_label');
    this.taxLabel = page.locator('.summary_tax_label');
    this.totalLabel = page.locator('.summary_total_label');
  }

  async getItemNames() {
    const arr = [];
    const count = await this.itemNames.count();
    for (let i = 0; i < count; i++) {
      arr.push((await this.itemNames.nth(i).textContent()).trim());
    }
    return arr;
  }

  async getItemPrices() {
    const arr = [];
    const count = await this.itemPrices.count();
    for (let i = 0; i < count; i++) {
      const p = (await this.itemPrices.nth(i).textContent()).trim();
      arr.push(parseFloat(p.replace('$', '')));
    }
    return arr;
  }

  async getSubtotalTaxTotal() {
    const subtotalText = (await this.subtotalLabel.textContent()).trim(); // "Item total: $xx.xx"
    const taxText = (await this.taxLabel.textContent()).trim(); // "Tax: $x.xx"
    const totalText = (await this.totalLabel.textContent()).trim(); // "Total: $xx.xx"

    const subtotal = parseFloat(subtotalText.split('$').pop());
    const tax = parseFloat(taxText.split('$').pop());
    const total = parseFloat(totalText.split('$').pop());
    return { subtotal, tax, total };
  }

  async finishPurchase() {
    await this.finishBtn.click();
  }
}

module.exports = { CheckoutOverviewPage };
