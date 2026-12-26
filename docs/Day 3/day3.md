# Day 3: Test execution, automation and multiple browsers

Project: **qe-bootcamp-kaveri** and SpurQuality project **DemoBlaze-03-KD**. Site under test: https://www.demoblaze.com. Date: 2026-12-26.

## Summary

| Step | Request or tool | Result |
|---|---|---|
| 1 | Execute all tests and collect evidence | 4 passed, 7 failed; 40 screenshots attached |
| 2 | Which test case is the best happy path? | DMKD-TC-001 |
| 3 | `qa_recommend_for_automation` | DMKD-TC-001 |
| 4 | `qa_explore` | 7 selectors saved |
| 5 | `qa_automate` | Test created for DMKD-TC-001; it passes |
| 6 | `qa_automation_review` | Not run: `SETUP_REQUIRED` |
| 7 | Multiple browsers, 1 retry, 1 worker | Done; all pass in Chromium and Firefox |

---

## 1. Executing the contact form tests

**Request:** Launch Playwright MCP, run all tests one by one, mark them and collect evidence.

- **Execution:** DMKD-FTE-001, round R1, from test plan DMKD-TP-001
- **Browser:** Chromium

### Results

| Test case | What it checks | Result |
|---|---|---|
| DMKD-TC-001 | Send a valid message | ✅ Passed |
| DMKD-TC-002 | Email empty | ❌ Failed |
| DMKD-TC-003 | Name empty | ❌ Failed |
| DMKD-TC-004 | Message empty | ❌ Failed |
| DMKD-TC-005 | All fields empty | ❌ Failed |
| DMKD-TC-006 | Six invalid email formats | ❌ Failed |
| DMKD-TC-007 | Less common valid emails | ✅ Passed |
| DMKD-TC-008 | Accented and special characters | ✅ Passed |
| DMKD-TC-009 | Correct an email, then send | ❌ Failed at step 1; steps 2 and 3 Blocked |
| DMKD-TC-010 | Spaces-only fields | ❌ Failed |
| DMKD-TC-011 | Close without sending | ✅ Passed |

**Why they failed:** the form accepted every input tried, showed "Thanks for the message!!" and closed. For empty fields and invalid emails this matches defect D-14. The TC-010 result rests on the assumption that spaces count as empty.

**Invalid emails accepted:** `abc`, `abc@`, `@example.com`, `a b@example.com`, `a@@example.com`, `user@.com`.

### Evidence

- 40 screenshots, saved in `evidence/DMKD-FTE-001/` and attached to their test steps.
- Browser alerts do not appear in screenshots, so a yellow "TEST NOTE" bar states what was captured.
- TC-009 steps 2 and 3 were captured after reopening the form.

### Problems met on the way

| Problem | What happened |
|---|---|
| Uploading screenshots was blocked by a permission check | Permission was then given for that one command, and all 40 uploads succeeded |
| Step updates returned "Execution details not found" | They succeeded once the iteration, project and user name were all stated |

---

## 2. Choosing a test case to automate

**DMKD-TC-001, "Verify visitor can send a message with all fields valid"**

- The core happy path, High priority, tagged HappyPath.
- Passed all 3 steps in the live run.
- Fixed test data and one clear result to check: the alert.

`qa_recommend_for_automation` picked the same case. TC-007 and 008 are also positive tests, and could later be added as extra data for the same scenario.

---

## 3. `qa_explore` DMKD-TC-001

The tool returned a plan. It proposed saving to `src/locators/`, but the project has no `src/` folder, so the selectors went to `locators/contactPage.json`.

| Name | Selector |
|---|---|
| `contactLink` | `#navbarExample a[data-target="#exampleModal"]` |
| `modal` | `#exampleModal` |
| `email` | `#recipient-email` |
| `name` | `#recipient-name` |
| `message` | `#message-text` |
| `sendButton` | `#exampleModal .modal-footer .btn-primary` |
| `closeButton` | `#exampleModal .modal-footer .btn-secondary` |

Each selector matches exactly one element. `closeButton` was checked as present but not clicked.

---

## 4. `qa_automate` DMKD-TC-001

The first attempt returned `MODULE_FILTER_EMPTIED_RESULTS`, after a shortened copy of the test case was passed. Retrying with the full record and module `Contact` worked.

### Files created

| File | What it holds |
|---|---|
| `feature/contact.feature` | The scenario, tagged `@DMKD-TC-001 @Contact @HappyPath @CON-3` |
| `steps/contact.steps.js` | The step definitions |
| `pages/ContactPage.js` | Page object |
| `testdata/contact.json` | Email, name, message and expected alert text |

`ContactPage` was also registered in `steps/hooks.js` and `support/world.js`.

The new test passed, as did the full suite (10 of 10 scenarios).

```bash
npx cucumber-js --tags @DMKD-TC-001
```

---

## 5. `qa_automation_review` DMKD-TC-001

Nothing was reviewed. The tool returned `SETUP_REQUIRED` and asked for `qa_setup`, although the profile had been saved on 25 December.

---

## 6. Multiple browsers, retries and workers

**Request:** Run tests on the browsers listed, comma-separated, in the environment file. Set retries to 1 and workers to 1.

### What changed

| Area | Change |
|---|---|
| Browser list | `config/qa.json` has `"chromium,firefox"`; stage and prod have `"chromium"` |
| Retries and workers | All three environments have `"retries": 1` and `"workers": 1` |
| Runner | New `scripts/run-tests.js` runs the suite once per browser and fails if any browser fails |
| Reports | With several browsers, each has its own `cucumber-report/<browser>/` folder |
| Names | Trace and video names include the browser |
| README | Updated to match |

All 10 scenarios passed in both Chromium and Firefox.

### Running one browser

In PowerShell:

```powershell
$env:BROWSER="firefox"; npm test
```

The setting stays in that terminal until `Remove-Item Env:BROWSER` is run.

### Things to know

- Use the `npm` commands. Running `npx cucumber-js` directly uses only the first browser.
- CI still runs Chromium only, because the workflow sets the browser itself.
- CI retries dropped from 2 to 1.
- Each extra browser creates another test user, cart entries and order on the demo site.

---

## Open items

- Close round R1 in DMKD-FTE-001.
- Raise a bug for D-14 and link it to the failed tests.
- Mark DMKD-TC-001 as automated in SpurQuality.
- Decide whether the contact test should be tagged `@smoke` so that CI runs it.
- Run `qa_setup` again, then the automation review.
- Commit the changes.
