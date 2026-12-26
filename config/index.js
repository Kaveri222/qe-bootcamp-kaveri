// Loads config/<TEST_ENV>.json and applies command-line overrides.
//   TEST_ENV = qa (default) | stage | prod
//   BROWSER  = chromium | firefox | webkit | chrome | msedge, or several separated by commas
//   HEADED   = true | false
//   BASE_URL = overrides the environment's URL
//   API_URL  = overrides the environment's API URL
//   RETRIES  = times to rerun a failed test
//   WORKERS  = scenarios run at the same time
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

// One browser or a comma separated list. scripts/run-tests.js runs the suite once for each.
const browsers = (process.env.BROWSER || settings.browser)
  .split(',')
  .map((name) => name.trim())
  .filter(Boolean);
const unknown = browsers.filter((name) => !BROWSERS[name]);
if (!browsers.length || unknown.length) {
  throw new Error(`Unknown BROWSER "${unknown.join(', ')}". Use any of: ${Object.keys(BROWSERS).join(', ')}`);
}
// A direct cucumber-js run uses the first one.
const [browser] = browsers;

const retries = Number(process.env.RETRIES || settings.retries);
if (!Number.isInteger(retries) || retries < 0) {
  throw new Error(`RETRIES must be a whole number, 0 or more. Got "${process.env.RETRIES}"`);
}

const workers = Number(process.env.WORKERS || settings.workers);
if (!Number.isInteger(workers) || workers < 1) {
  throw new Error(`WORKERS must be a whole number, 1 or more. Got "${process.env.WORKERS || settings.workers}"`);
}

module.exports = {
  ...settings,
  workers,
  browsers,
  retries,
  env,
  browser,
  ...BROWSERS[browser],
  baseURL: process.env.BASE_URL || settings.baseURL,
  apiURL: process.env.API_URL || settings.apiURL,
  headed: process.env.HEADED ? process.env.HEADED === 'true' : settings.headed,
};
