const config = require('./config');

// scripts/run-tests.js gives each browser its own folder when there are several.
const reportDir = process.env.REPORT_DIR || 'cucumber-report';

module.exports = {
  default: {
    retry: config.retries,
    parallel: config.workers,
    paths: ['feature/**/*.feature'],
    require: ['support/**/*.js', 'steps/**/*.js'],
    format: [
      'progress',
      `html:${reportDir}/report.html`,
      // Lists scenarios that passed only after a retry.
      `"./reporters/flakyReporter.js":"${reportDir}/flaky.txt"`,
    ],
  },
};
