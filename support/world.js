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
  /** @type {Record<string, any>} this scenario's entry from testdata/ */
  data;
}

setWorldConstructor(CustomWorld);
