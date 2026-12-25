// The navigation bar and its log in modal. Selectors live in locators/header.json.
const locators = require('../locators/header.json');

class Header {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.welcome = page.locator(locators.welcome);
    this.logoutLink = page.locator(locators.logoutLink);
  }

  async logIn(username, password) {
    await this.page.locator(locators.loginLink).click();
    const modal = this.page.locator(locators.loginModal);
    await modal.locator(locators.loginUsername).fill(username);
    await modal.locator(locators.loginPassword).fill(password);
    await modal.getByRole('button', { name: 'Log in' }).click();
  }

  async openCart() {
    await this.page.locator(locators.cartLink).click();
  }
}

module.exports = { Header };
