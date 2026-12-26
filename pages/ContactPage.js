// The contact form dialog. Selectors live in locators/contactPage.json.
const locators = require('../locators/contactPage.json');

class ContactPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.modal = page.locator(locators.modal);
    this.email = page.locator(locators.email);
    this.name = page.locator(locators.name);
    this.message = page.locator(locators.message);
  }

  async open() {
    await this.page.locator(locators.contactLink).click();
  }

  /** @param {{ email: string, name: string, message: string }} details */
  async fill({ email, name, message }) {
    await this.email.fill(email);
    await this.name.fill(name);
    await this.message.fill(message);
  }

  /** Sends the message and returns the text of the confirmation alert. */
  async send() {
    const alert = this.page.waitForEvent('dialog');
    const click = this.page.locator(locators.sendButton).click();
    const dialog = await alert;
    const text = dialog.message();
    await dialog.accept();
    await click;
    return text;
  }
}

module.exports = { ContactPage };
