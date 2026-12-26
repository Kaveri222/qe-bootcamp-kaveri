// Runs Cucumber once for each browser of the environment (see config/).
// Arguments are passed on, for example: node scripts/run-tests.js --tags @smoke
const { spawnSync } = require('child_process');
const path = require('path');
const config = require('../config');

const cucumber = path.join(
  path.dirname(require.resolve('@cucumber/cucumber/package.json')),
  'bin',
  'cucumber.js',
);
const failed = [];

for (const browser of config.browsers) {
  console.log(`\n=== ${browser} (${config.env}) ===`);
  const env = { ...process.env, BROWSER: browser };
  if (config.browsers.length > 1) env.REPORT_DIR = `cucumber-report/${browser}`;

  const { status } = spawnSync(process.execPath, [cucumber, ...process.argv.slice(2)], {
    env,
    stdio: 'inherit',
  });
  if (status !== 0) failed.push(browser);
}

if (failed.length) {
  console.error(`\nFailed in: ${failed.join(', ')}`);
  process.exitCode = 1;
}
