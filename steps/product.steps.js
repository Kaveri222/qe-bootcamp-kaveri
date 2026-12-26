const { When } = require('@cucumber/cucumber');
const { expect } = require('../support/expect');

When('I add a product to the cart', async function () {
  await this.homePage.openProduct(this.data.product);
  await expect(this.productPage.name).toHaveText(this.data.product);
  expect(await this.productPage.addToCart()).toContain('Product added');
});
