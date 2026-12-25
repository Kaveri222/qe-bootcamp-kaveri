// Cucumber formatter that reports scenarios which failed and then passed on a retry,
// so that retries do not hide flaky tests. On GitHub Actions it also adds a warning
// annotation and a section in the job summary.
const fs = require('fs');
const { Formatter } = require('@cucumber/cucumber');

class FlakyReporter extends Formatter {
  constructor(options) {
    super(options);
    const flaky = [];

    options.eventBroadcaster.on('envelope', ({ testCaseFinished, testRunFinished }) => {
      if (testCaseFinished) {
        const { attempt, pickle, worstTestStepResult, willBeRetried } =
          options.eventDataCollector.getTestCaseAttempt(testCaseFinished.testCaseStartedId);
        if (attempt > 0 && !willBeRetried && worstTestStepResult.status === 'PASSED') {
          flaky.push(`${pickle.uri}: "${pickle.name}" passed on attempt ${attempt + 1}`);
        }
      }
      if (testRunFinished) this.report(flaky);
    });
  }

  report(flaky) {
    const list = flaky.map((line) => `- ${line}`).join('\n');
    this.log(flaky.length ? `Flaky scenarios:\n${list}\n` : 'No flaky scenarios.\n');
    if (!flaky.length || !process.env.GITHUB_ACTIONS) return;

    for (const line of flaky) process.stdout.write(`\n::warning title=Flaky scenario::${line}\n`);
    if (process.env.GITHUB_STEP_SUMMARY) {
      fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### Flaky scenarios\n\n${list}\n`);
    }
  }
}

module.exports = FlakyReporter;
