const config = require('./config');

module.exports = {
  default: {
    retry: config.retries,
    paths: ['feature/**/*.feature'],
    require: ['support/**/*.js', 'steps/**/*.js'],
    format: [
      'progress',
      'html:cucumber-report/report.html',
      // Lists scenarios that passed only after a retry.
      '"./reporters/flakyReporter.js":"cucumber-report/flaky.txt"',
    ],
  },
};
