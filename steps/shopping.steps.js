const { randomUUID } = require('crypto');
const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('../support/expect');
const config = require('../config');

When('I filter the products by category', async function () {
  await this.homePage.filterBy(this.data.category);
});

Then("I should see only that category's products", async function () {
  await expect(this.homePage.productTitles).toHaveText(this.data.products);
});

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

When('I add a product to the cart', async function () {
  await this.homePage.openProduct(this.data.product);
  await expect(this.productPage.name).toHaveText(this.data.product);
  expect(await this.productPage.addToCart()).toContain('Product added');
});

When('I open my cart', async function () {
  await this.header.openCart();
});

Then('my cart should contain the product', async function () {
  await expect(this.cartPage.rows).toHaveCount(1);
  await expect(this.cartPage.rows).toContainText(this.data.product);
  await expect(this.cartPage.total).toHaveText(this.data.price);
});

When('I place an order', async function () {
  // The order takes its amount from the loaded total.
  await expect(this.cartPage.total).toHaveText(this.data.price);
  await this.cartPage.placeOrder(this.data.order);
});

Then('my order should be confirmed', async function () {
  await expect(this.cartPage.confirmationTitle).toHaveText('Thank you for your purchase!');
  await expect(this.cartPage.confirmationDetails).toContainText(`Amount: ${this.data.price} USD`);
  await expect(this.cartPage.confirmationDetails).toContainText(`Name: ${this.data.order.name}`);
});
