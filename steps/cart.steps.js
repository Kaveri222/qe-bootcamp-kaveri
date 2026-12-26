const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('../support/expect');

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
