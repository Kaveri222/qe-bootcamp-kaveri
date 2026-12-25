const config = require('./config');

module.exports = {
  default: {
    retry: config.retries,
    paths: ['feature/**/*.feature'],
    require: ['support/**/*.js', 'steps/**/*.js'],
    format: ['progress', 'html:cucumber-report/report.html'],
  },
};
