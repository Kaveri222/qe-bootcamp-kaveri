// A single product's page. Selectors live in locators/productPage.json.
const locators = require('../locators/productPage.json');

class ProductPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.name = page.locator(locators.name);
  }

  /** Adds the product and returns the text of the confirmation alert. */
  async addToCart() {
    const alert = this.page.waitForEvent('dialog');
    await this.page.getByRole('link', { name: locators.addToCart }).click();
    const dialog = await alert;
    const message = dialog.message();
    await dialog.accept();
    return message;
  }
}

module.exports = { ProductPage };
