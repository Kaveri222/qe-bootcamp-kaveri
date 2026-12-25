// The cart and its order form. Selectors live in locators/cartPage.json.
const locators = require('../locators/cartPage.json');

class CartPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.rows = page.locator(locators.rows);
    this.total = page.locator(locators.total);
    this.confirmation = page.locator(locators.confirmation);
    this.confirmationTitle = this.confirmation.locator(locators.confirmationTitle);
    this.confirmationDetails = this.confirmation.locator(locators.confirmationDetails);
  }

  /** @param {Record<string, string>} details one value per field in locators.fields */
  async placeOrder(details) {
    await this.page.getByRole('button', { name: locators.placeOrder }).click();
    const modal = this.page.locator(locators.orderModal);
    for (const [field, selector] of Object.entries(locators.fields)) {
      await modal.locator(selector).fill(details[field]);
    }
    await modal.getByRole('button', { name: locators.purchase }).click();
  }
}

module.exports = { CartPage };
