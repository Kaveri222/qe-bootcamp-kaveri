// Loads testdata/<feature file name>.json and returns the entry for a scenario name.
const fs = require('fs');
const path = require('path');

function getTestData(featureUri, scenarioName) {
  const file = path.join('testdata', `${path.basename(featureUri, '.feature')}.json`);
  const data = JSON.parse(fs.readFileSync(path.resolve(__dirname, '..', file), 'utf8'));
  if (!data[scenarioName]) {
    throw new Error(`No test data for scenario "${scenarioName}" in ${file}`);
  }
  return data[scenarioName];
}

module.exports = { getTestData };
