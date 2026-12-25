// Page object for the Demoblaze home page. Selectors live in locators/homePage.json.
// Note: the category links all share id="itemc" (invalid duplicate IDs),
// so a single category is located by role + accessible name instead.
const locators = require('../locators/homePage.json');

class HomePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.categoriesHeader = page.locator(locators.categoriesHeader);
    this.categoryLinks = page.locator(locators.categoryLinks);
    this.productTitles = page.locator(locators.productTitles);
  }

  async goto() {
    await this.page.goto('/');
  }

  /** @param {string} name the link text of the category */
  async filterBy(name) {
    // Wait for the unfiltered list first, so it cannot arrive after the filtered one.
    await this.productTitles.first().waitFor();
    await this.category(name).click();
  }

  /** @param {string} name the product title */
  async openProduct(name) {
    await this.productTitles.getByRole('link', { name, exact: true }).click();
  }

  /** @param {string} name the link text of the category */
  category(name) {
    const role = /** @type {'link'} */ (locators.categoryLinkRole);
    return this.page.getByRole(role, { name, exact: true });
  }
}

module.exports = { HomePage };
