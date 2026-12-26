const { randomUUID } = require('crypto');
const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('../support/expect');
const config = require('../config');

// Created through the API: signing up is setup here, not the behaviour under test.
// The credentials are random for each run, so none are stored in the repository.
Given('I am a registered shopper', async function () {
  const username = `${this.data.usernamePrefix}_${randomUUID()}`;
  const password = randomUUID();
  const response = await this.context.request.post(`${config.apiURL}/signup`, {
    // The site sends passwords base64-encoded.
    data: { username, password: Buffer.from(password).toString('base64') },
  });
  expect(response.ok()).toBe(true);
  expect(await response.text()).not.toContain('errorMessage');
  this.user = { username, password };
});

When('I log in', async function () {
  await this.header.logIn(this.user.username, this.user.password);
});

Then('I should be greeted by name', async function () {
  await expect(this.header.welcome).toHaveText(`Welcome ${this.user.username}`);
  await expect(this.header.logoutLink).toBeVisible();
});

When('I open my cart', async function () {
  await this.header.openCart();
});
