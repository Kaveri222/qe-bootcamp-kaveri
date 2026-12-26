const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('../support/expect');

When('I open the contact form', async function () {
  await this.contactPage.open();
});

Then('I should see the email, name and message fields', async function () {
  await expect(this.contactPage.email).toBeVisible();
  await expect(this.contactPage.name).toBeVisible();
  await expect(this.contactPage.message).toBeVisible();
});

When('I fill in the contact form', async function () {
  await this.contactPage.fill(this.data);
});

Then('the contact form should show the entered values', async function () {
  await expect(this.contactPage.email).toHaveValue(this.data.email);
  await expect(this.contactPage.name).toHaveValue(this.data.name);
  await expect(this.contactPage.message).toHaveValue(this.data.message);
});

When('I send the message', async function () {
  this.alertMessage = await this.contactPage.send();
});

Then('I should see the message confirmation', async function () {
  expect(this.alertMessage).toBe(this.data.confirmation);
});
