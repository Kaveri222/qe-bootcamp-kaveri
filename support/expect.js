// Playwright's expect with the environment's assertion timeout, for the Cucumber steps.
const { expect } = require('@playwright/test');
const config = require('../config');

module.exports = { expect: expect.configure({ timeout: config.timeouts.expect }) };
