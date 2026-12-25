// Loads config/<TEST_ENV>.json and applies command-line overrides.
//   TEST_ENV = qa (default) | stage | prod
//   BROWSER  = chromium | firefox | webkit | chrome | msedge
//   HEADED   = true | false
//   BASE_URL = overrides the environment's URL
//   API_URL  = overrides the environment's API URL
//   RETRIES  = times to rerun a failed test (default: 2 on CI, else the environment's value)
const fs = require('fs');
const path = require('path');

// Browser name -> Playwright engine and, for branded browsers, its channel.
const BROWSERS = {
  chromium: { engine: 'chromium', device: 'Desktop Chrome' },
  firefox: { engine: 'firefox', device: 'Desktop Firefox' },
  webkit: { engine: 'webkit', device: 'Desktop Safari' },
  chrome: { engine: 'chromium', device: 'Desktop Chrome', channel: 'chrome' },
  msedge: { engine: 'chromium', device: 'Desktop Edge', channel: 'msedge' },
};

const env = process.env.TEST_ENV || 'qa';
const file = path.join(__dirname, `${env}.json`);
if (!fs.existsSync(file)) {
  throw new Error(`Unknown TEST_ENV "${env}": ${file} does not exist`);
}
const settings = JSON.parse(fs.readFileSync(file, 'utf8'));

const browser = process.env.BROWSER || settings.browser;
if (!BROWSERS[browser]) {
  throw new Error(`Unknown BROWSER "${browser}". Use one of: ${Object.keys(BROWSERS).join(', ')}`);
}

const retries = Number(process.env.RETRIES || (process.env.CI ? 2 : settings.retries));
if (!Number.isInteger(retries) || retries < 0) {
  throw new Error(`RETRIES must be a whole number, 0 or more. Got "${process.env.RETRIES}"`);
}

module.exports = {
  ...settings,
  retries,
  env,
  browser,
  ...BROWSERS[browser],
  baseURL: process.env.BASE_URL || settings.baseURL,
  apiURL: process.env.API_URL || settings.apiURL,
  headed: process.env.HEADED ? process.env.HEADED === 'true' : settings.headed,
};
