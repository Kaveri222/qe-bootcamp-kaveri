# qe-bootcamp-kaveri

UI tests for the [Demoblaze](https://www.demoblaze.com) demo store, written with Cucumber and Playwright.

## Setup

Needs Node.js (CI uses version 24).

```bash
npm ci
npx playwright install chromium firefox
```

## Running the tests

| Command | What it runs |
|---|---|
| `npm test` | All scenarios |
| `npm run test:smoke` | Scenarios tagged `@smoke` |
| `npm run test:headed` | All scenarios with the browser visible |
| `npm run test:qa` / `test:stage` / `test:prod` | All scenarios with that environment's settings |

## Settings

Each environment has a file in `config/`. These environment variables override it:

| Variable | Values |
|---|---|
| `TEST_ENV` | `qa` (default), `stage`, `prod` |
| `BROWSER` | `chromium`, `firefox`, `webkit`, `chrome`, `msedge`, or several separated by commas |
| `HEADED` | `true`, `false` |
| `BASE_URL` | The site's URL |
| `API_URL` | The site's API URL |
| `RETRIES` | Times to rerun a failed scenario (1 by default) |
| `WORKERS` | Scenarios run at the same time (1 by default) |

All three environments currently point to the same public site. They differ in timeouts and browsers.

### Several browsers

List them in the environment file, for example `"browser": "chromium,firefox"`. The `npm` commands run all the scenarios in each browser in turn, write each report to `cucumber-report/<browser>/` and fail if any browser fails. Running `npx cucumber-js` directly uses only the first browser.

## Layout

| Folder | Contents |
|---|---|
| `feature/` | Gherkin scenarios |
| `steps/` | Step definitions and hooks |
| `pages/` | Page objects |
| `locators/` | Selectors used by the page objects |
| `testdata/` | One file per feature, keyed by scenario name |
| `support/` | Cucumber world, `expect` and the test data loader |
| `reporters/` | Flaky scenario reporter |
| `config/` | Environment settings |

For a `Scenario Outline`, put an `Examples` value in its name so that each row gets its own test data.

## When a test fails

- `cucumber-report/report.html` holds the report, with a screenshot and video of each failure.
- `traces/` holds a Playwright trace of each failed attempt. Open one with `npx playwright show-trace traces/<file>.zip`.
- `cucumber-report/flaky.txt` lists scenarios that passed only after a retry. Fix these rather than relying on the retry.

## CI

CI runs the `@smoke` scenarios on a push to `main` and on manual runs from the Actions tab. Run the other scenarios locally with `npm test`.

Reports, traces and videos are uploaded as a build artifact and kept for 14 days. Flaky scenarios appear as warnings and in the job summary.

## Test data on the public site

The log in scenario signs up a new user with random credentials on each run, and the cart and order scenarios write to the site's database. The order uses a standard test card number. Don't point these scenarios at a real store.
