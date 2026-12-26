# Day 1: Improving the test framework and writing the PRD

Project: **qe-bootcamp-kaveri** (Cucumber and Playwright tests for [Demoblaze](https://www.demoblaze.com)). Branch: `enhancement`. Date: 2026-12-25.

## Summary

| Step | Request | Result |
|---|---|---|
| 1 | Feedback on the framework | Sound base, with gaps in CI, diagnosis and coverage |
| 2 | Implement suggestions 1 to 5 | Done; 9 of 9 scenarios passed |
| 3 | Ignore suggestion 1 | CI triggers restored |
| 4 | Commit message | Provided |
| 5 | `qa_setup` | Project profile saved |
| 6 | `qa_ask` what is Demoblaze | Answered from the knowledge base |
| 7 | Explore the site and write a PRD | PRD and 14 defects |
| 8 | Rewrite the PRD as a product owner | Done; defects moved to their own file |
| 9 | Separate functional and non-functional requirements | Done |
| 10 | `qa_ingest` the PRD | Skipped; knowledge base not updated |
| 11 | `qa_ask` about payment options | Credit card only, simulated |

---

## 1. Framework feedback

**Request:** Should we add more to this framework? Research test automation practices and give feedback.

**What was already good:** a fresh browser context per scenario, auto-retrying assertions, no hard-coded sleeps, page objects, and failure videos and screenshots in CI.

### Suggestions

**Fix first**

1. **Run tests on pull requests.** CI ran only on a push to `main` or manually, so a broken change was found after merging. A nightly run would also help, since the site can change without a commit.
2. **Capture Playwright traces.** A trace shows the DOM, network and console at each step, which video does not.
3. **Make retries visible.** Retries on CI could let a flaky test pass unnoticed.

**Coverage**

4. **Test behaviour, not only presence.** All three scenarios checked the home page title and categories. Add category filtering, add to cart, log in and place order.

**Maintainability**

5. Add a README.
6. Add ESLint and a type check.
7. Revisit test data keyed by scenario name, since renaming a scenario breaks it.
8. Make the environments real, or say they are placeholders: qa, stage and prod point to the same URL.

**Later:** parallel runs, JUnit output, accessibility checks with axe, and API tests.

### Sources

- Playwright: Best Practices
- Cucumber: Anti-patterns
- How to Fix Flaky Tests in 2026 (vendor blog)
- Flaky UI Tests: Root Causes, Fix Patterns, and Prevention (practitioner blog)

---

## 2. Implementing suggestions 1 to 5

The existing tests were run first and passed (3 of 3). The site's scripts and API were then read, so that locators, waits and test data matched the real pages.

| # | Item | What changed |
|---|---|---|
| 1 | PR and nightly runs | `tests.yml` ran on pull requests and every night (later removed, see below) |
| 2 | Traces | A failed scenario saves a Playwright trace to `traces/`, which CI uploads |
| 3 | Visible retries | `reporters/flakyReporter.js` lists scenarios that passed only on retry |
| 4 | Behaviour tests | `feature/shopping.feature`: filtering (3 categories), log in, add to cart, place order |
| 5 | README | [README.md](../../README.md) covers setup, commands, settings and failures |

Also added:

- Page objects `Header`, `ProductPage` and `CartPage`, with their locator files.
- `testdata/shopping.json` and `steps/shopping.steps.js`.
- An `apiURL` setting in each environment, used to create the log in test user.

### Results

- All 9 scenarios passed (3 existing, 6 new), then three more runs in a row.
- Trace and flaky reporting were checked with a temporary scenario that failed once, which was then removed.

### Things to know

- The new tests write to the public demo site: each full run creates a user and cart entries.
- Product names and prices are fixed in `shopping.json`, so a catalog change on the site will fail those tests.

### "Ignore item 1 for now"

The pull request and nightly triggers were removed, so CI again runs only on a push to `main` and manual runs. The trace upload stayed, as it belongs to item 2.

CI runs only the three `@smoke` scenarios. Run `npm test` locally to exercise the six new ones. The workflow change had not been run on GitHub.

### Commit message

```
Add shopping scenarios, failure traces and flaky test report

- Add scenarios for category filtering, log in, add to cart and
  place order, with page objects, locators and test data
- Add apiURL to each environment to create the log in test user
- Save a Playwright trace for each failed attempt and upload it in CI
- Report scenarios that pass only after a retry
- Add a README

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>
```

---

## 3. `qa_setup`

The project profile was saved for the SpurQuality QA tools.

| Setting | Saved value |
|---|---|
| Stack | JavaScript, Cucumber, Playwright |
| Folders | feature, steps, pages, locators, testdata |
| App URL | https://www.demoblaze.com (qa) |
| Base branch | main |
| Run command | `npx cucumber-js --tags {tag} --format json:cucumber-report/report.json` |
| Results file | `cucumber-report/report.json` |

The run command was not tried. No SpurQuality project was linked at this point.

**Defaults that do not match the code:**

| Profile has | Project has |
|---|---|
| `src/config/cucumber.config.js` | `cucumber.js` |
| Step files named `*Steps.js` | `*.steps.js` |
| A `BasePage.js` base page | No base page |

---

## 4. `qa_ask`: what is Demoblaze?

Demoblaze, also called "Product Store", is an online shop for phones, laptops and monitors. It is the site the tests run against.

A shopper can:

- **Browse:** filter by category and page through 15 products (7 phones, 6 laptops, 2 monitors).
- **Buy:** open a product, add it to the cart, delete items and place an order.
- **Use an account:** sign up, log in and log out. An account is not needed to buy.
- **Get in touch:** send a contact message and watch the About Us video.

The answer came from an older PRD in the knowledge base (Draft v1.0). Gaps in the tests against its acceptance criteria:

- Purchase with an empty name and card should show an error.
- Deleting a cart item should update the total.
- Next and Previous paging.

---

## 5. Exploring the site and writing the PRD

**Request:** Explore the site as a user with Playwright MCP and write a detailed PRD under `docs/`.

Covered: home page, categories, paging, product pages, cart, checkout (including invalid input), sign up, log in, contact, About us and mobile layout. Exploring created test accounts, orders and contact messages on the public site.

The first PRD was reverse-engineered, with each requirement marked Met or Not met.

### Defects found

14 defects were recorded; see [demoblaze-defects.md](../demoblaze-defects.md). The most serious:

- An order goes through with an empty cart, for 0 USD.
- Any text, such as `abc`, is accepted as a card number.
- The full card number is shown on the order confirmation.
- The confirmation date is a month behind.
- A guest's cart does not appear after log in.

Not covered: other browsers, screen readers, load testing, security testing and session expiry.

---

## 6. Rewriting the PRD

### As a product owner's document

**Request:** Remove the observations and make it read as if a product owner wrote it before the app was built.

The PRD now has a vision, personas, user stories, requirements, launch standards and a release plan. The defects moved to their own file.

It describes how the store **should** behave, so tests written from it will fail on the live site in places:

- Checkout is blocked for an empty cart.
- Passwords need at least 8 characters.
- A failed log in shows one message, "Incorrect username or password."
- "This user already exist." is corrected to "This user already exists."

The personas, success targets, password length, uptime, accessibility level and release milestones are suggestions to confirm.

### Functional and non-functional requirements

| Section | Covers |
|---|---|
| 7. Functional | Navigation, catalog, product page, cart, checkout, accounts, contact and About us |
| 8. Non-functional | Performance, security, privacy, usability and accessibility, compatibility, reliability |

Each non-functional requirement got its own ID and priority, which need checking. The launch catalog moved to an appendix.

Result: [demoblaze-prd.md](../demoblaze-prd.md).

---

## 7. `qa_ingest` the PRD

Nothing was ingested. The tool reported `demoblaze-prd.md` as "already ingested and unchanged", although the stored document is a different, older version. The match is most likely by title.

| Option | Effect |
|---|---|
| Overwrite | The older version is removed, including its success metrics and analytics events |
| Keep both under a new name | Answers could mix the two, which differ in places |

---

## 8. `qa_ask`: payment options

Credit card is the only option, and in version 1.0 payment is simulated, so the card is not charged (source: CHK-10 in the older PRD). No PayPal or cash on delivery appeared in what was retrieved.

The two PRDs differ on one detail:

| Card number on the confirmation | |
|---|---|
| Stored (older) PRD | Shows the number as entered |
| New PRD | Shows only the last four digits |

---

## Open items

- Decide whether to overwrite the stored PRD in the knowledge base. Until then, generated tests may expect the full card number.
- Confirm the suggested targets and priorities in the new PRD.
