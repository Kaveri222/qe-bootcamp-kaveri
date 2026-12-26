// Per-scenario context: hooks attach the browser objects, steps read them via `this`.
const { setWorldConstructor, setDefaultTimeout, World } = require('@cucumber/cucumber');
const config = require('../config');

// Cucumber applies this to each step and hook, not to a whole scenario.
setDefaultTimeout(config.timeouts.test);

class CustomWorld extends World {
  /** @type {import('@playwright/test').BrowserContext} */
  context;
  /** @type {import('@playwright/test').Page} */
  page;
  /** @type {import('../pages/HomePage').HomePage} */
  homePage;
  /** @type {import('../pages/Header').Header} */
  header;
  /** @type {import('../pages/ProductPage').ProductPage} */
  productPage;
  /** @type {import('../pages/CartPage').CartPage} */
  cartPage;
  /** @type {import('../pages/ContactPage').ContactPage} */
  contactPage;
  /** @type {string | undefined} text of the alert shown after sending a message */
  alertMessage;
  /** @type {{ username: string, password: string } | undefined} created by the login scenario */
  user;
  /** @type {Record<string, any>} this scenario's entry from testdata/ */
  data;
}

setWorldConstructor(CustomWorld);
