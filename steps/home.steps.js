const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('../support/expect');

Given('I am on the Demoblaze home page', async function () {
  await this.homePage.goto();
});

Then('the page title should be correct', async function () {
  await expect(this.page).toHaveTitle(this.data.title);
});

Then('I should see the categories header', async function () {
  await expect(this.homePage.categoriesHeader).toHaveText(this.data.header);
  await expect(this.homePage.categoriesHeader).toBeVisible();
});

Then('I should see all the categories in order', async function () {
  await expect(this.homePage.categoryLinks).toHaveText(this.data.categories);
});

Then('every category should be visible', async function () {
  for (const name of this.data.categories) {
    await expect(this.homePage.category(name)).toBeVisible();
  }
});

When('I filter the products by category', async function () {
  await this.homePage.filterBy(this.data.category);
});

Then("I should see only that category's products", async function () {
  await expect(this.homePage.productTitles).toHaveText(this.data.products);
});
