const { BeforeAll, AfterAll, Before, After, Status } = require('@cucumber/cucumber');
const fs = require('fs');
const path = require('path');
const playwright = require('@playwright/test');
const config = require('../config');
const { HomePage } = require('../pages/HomePage');
const { getTestData } = require('../support/testData');

// Environment, browser and timeouts come from config/.
let browser;

BeforeAll(async function () {
  browser = await playwright[config.engine].launch({
    headless: !config.headed,
    channel: config.channel,
  });
});

AfterAll(async function () {
  await browser?.close();
});

// A fresh context per scenario keeps scenarios independent.
Before(async function ({ pickle }) {
  this.data = getTestData(pickle.uri, pickle.name);
  this.context = await browser.newContext({
    ...playwright.devices[config.device],
    baseURL: config.baseURL,
    // Every scenario is recorded; the After hook keeps only the failed ones.
    recordVideo: { dir: 'videos/.tmp' },
  });
  this.context.setDefaultTimeout(config.timeouts.action);
  this.context.setDefaultNavigationTimeout(config.timeouts.navigation);
  this.page = await this.context.newPage();
  this.homePage = new HomePage(this.page);
});

After(async function ({ result, pickle }) {
  const failed = result?.status === Status.FAILED;
  if (failed && this.page) {
    this.attach(await this.page.screenshot(), 'image/png');
  }

  const video = this.page?.video();
  // The video file is only complete once the context is closed.
  await this.context?.close();
  if (!video) return;

  if (failed) {
    const name = pickle.name.replace(/[^a-z0-9]+/gi, '-');
    const file = path.join('videos', `${name}-${Date.now()}.webm`);
    await video.saveAs(file);
    this.attach(fs.readFileSync(file), 'video/webm');
  }
  await video.delete();
});
