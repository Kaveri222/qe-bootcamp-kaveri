# Day 2: From PRD to test plan in SpurQuality

Project: **DemoBlaze-03-KD**. Source document: [demoblaze-prd.md](../demoblaze-prd.md). Date: 2026-12-25.

## Summary

| Step | Request or tool | Result |
|---|---|---|
| 1 | Create epics and stories from the PRD | 8 epics and 28 stories |
| 2 | Find the contact form stories | DMKD-ST-022 |
| 3 | `qa_analyze` | Story testable; gaps found |
| 4 | `qa_generate_test` | 9 test cases |
| 5 | `qa_test_case_review` | Score 80; 11 test cases after fixes |
| 6 | Upload to SpurQuality | DMKD-TC-001 to 011 |
| 7 | Approve | Blocked by the review workflow, then done after a settings change |
| 8 | Create a test plan | DMKD-TP-001 with all 11 tests |

---

## 1. Epics and user stories

**Request:** From `demoblaze-prd.md`, create detailed epics and user stories in DemoBlaze-03-KD.

The project was checked first and was empty, so there was nothing to duplicate. Each story has an "As a… I want… so that…" statement, acceptance criteria tagged with requirement IDs, and a link to its epic. All 56 PRD requirements are covered.

### Epics

| Epic | Name | Stories | PRD requirements |
|---|---|---|---|
| DMKD-EP-001 | Navigation and Site Layout | ST-001 to 003 | NAV-1 to 5 |
| DMKD-EP-002 | Catalog Browsing | ST-004 to 007 | CAT-1 to 7 |
| DMKD-EP-003 | Product Details | ST-008 to 010 | PDP-1 to 4 |
| DMKD-EP-004 | Shopping Cart | ST-011 to 014 | CRT-1 to 7 |
| DMKD-EP-005 | Checkout and Order Confirmation | ST-015 to 018 | ORD-1 to 9 |
| DMKD-EP-006 | User Accounts | ST-019 to 021 | ACC-1 to 8 |
| DMKD-EP-007 | Contact and About Us | ST-022 to 023 | CON-1 to 3, ABT-1 |
| DMKD-EP-008 | Non-Functional Quality | ST-024 to 028 | PERF, SEC, PRIV, USE, COMP, REL |

### Stories

| Story | Summary |
|---|---|
| DMKD-ST-001 | Use the same navigation on every page (NAV-1, NAV-3) |
| DMKD-ST-002 | See that I am signed in (NAV-2) |
| DMKD-ST-003 | See featured products and store details (NAV-4, NAV-5) |
| DMKD-ST-004 | Browse products as cards (CAT-1) |
| DMKD-ST-005 | Filter the catalog by category (CAT-2, CAT-3) |
| DMKD-ST-006 | Page through the catalog (CAT-4, CAT-5, CAT-6) |
| DMKD-ST-007 | Keep my place when returning from a product (CAT-7) |
| DMKD-ST-008 | View a product's details and price (PDP-1) |
| DMKD-ST-009 | Add a product to the cart (PDP-2, PDP-3) |
| DMKD-ST-010 | Be told when a product does not exist (PDP-4) |
| DMKD-ST-011 | Review my cart and total (CRT-1, CRT-2) |
| DMKD-ST-012 | Remove an item from my cart (CRT-3) |
| DMKD-ST-013 | Keep my cart across reloads and log ins (CRT-4, CRT-5, CRT-6) |
| DMKD-ST-014 | See a clear message when my cart is empty (CRT-7) |
| DMKD-ST-015 | Start an order from my cart (ORD-1, ORD-2) |
| DMKD-ST-016 | Have my order details validated (ORD-3, ORD-4, ORD-5) |
| DMKD-ST-017 | Get a confirmation of my order (ORD-6, ORD-7, ORD-8) |
| DMKD-ST-018 | Never be ordered twice for one purchase (ORD-9) |
| DMKD-ST-019 | Sign up for an account (ACC-1 to ACC-4) |
| DMKD-ST-020 | Log in and log out (ACC-5, ACC-6, ACC-7) |
| DMKD-ST-021 | Buy without creating an account (ACC-8) |
| DMKD-ST-022 | Send a message to the store (CON-1, CON-2, CON-3) |
| DMKD-ST-023 | Watch the About us video (ABT-1) |
| DMKD-ST-024 | Use a fast and available store (PERF-1, REL-1) |
| DMKD-ST-025 | Trust the store with my data (SEC-1 to SEC-4) |
| DMKD-ST-026 | Know how my information is used (PRIV-1, PRIV-2) |
| DMKD-ST-027 | Shop on a small screen and with assistive technology (USE-1, USE-2, USE-3) |
| DMKD-ST-028 | Shop in my preferred browser (COMP-1) |

### Check before sprint planning

- **Story points:** all stories have the default of 2, so they still need estimating.
- **Priority:** recorded as a label (P0, P1, P2). Where a story mixes priorities, the criteria show the individual ones.
- **Acceptance criteria:** a few details were added to make them testable, such as no "Add to cart" on a missing product.
- **Live site:** the stories describe intended behaviour, so some will fail today. See [demoblaze-defects.md](../demoblaze-defects.md).

---

## 2. Which stories cover the contact form?

Only **DMKD-ST-022**, "Send a message to the store" (epic DMKD-EP-007, priority P2).

| Requirement | Acceptance criterion |
|---|---|
| CON-1 | The form asks for email, name and message, and is not sent if any is empty |
| CON-2 | An invalid email address is refused before sending |
| CON-3 | A sent message is confirmed with "Thanks for the message!!" |

DMKD-ST-001 also mentions the Contact link on every page, but does not cover the form. The live site fails CON-1 and CON-2: it accepts an empty form and an invalid email (defect D-14).

---

## 3. `qa_analyze` DMKD-ST-022

The happy path is testable, but the validation rules are too loose to write exact expected results. The story had no test cases yet.

### Gaps to settle with the product owner

1. **Error messages:** what does the visitor see for an empty field or an invalid email?
2. **After sending:** does the dialog close and are the fields cleared?
3. **Delivery:** where does the message go? The live site's script sends nothing to a server.
4. **Limits:** is there a maximum length, and does a field with only spaces count as empty?
5. **Close:** is typed text discarded or kept?

### Scenarios to cover

- Send with all fields valid
- Send with each field empty in turn, then all empty
- Invalid emails, such as `abc`, `a@` and `@b.com`
- Spaces only, very long text, special characters and script-like input
- Close without sending, then reopen
- Select Send twice quickly

### Caveats

- The knowledge base had no related content, so the analysis rests on the story text alone.
- The older stored PRD listed email validation as an open question, so confirm that CON-2 is really required.
- The tool suggested DMKD-ST-019 (sign up) as an earlier version of this story. It looks like a false match.

---

## 4. `qa_generate_test` DMKD-ST-022

Nine test cases were generated from the story's three criteria, without assuming any error message wording.

| Case | Title | Priority |
|---|---|---|
| TC-1 | Send a message with all fields valid | High |
| TC-2 | Not sent when email is empty | High |
| TC-3 | Not sent when name is empty | High |
| TC-4 | Not sent when message is empty | High |
| TC-5 | Not sent when all fields are empty | High |
| TC-6 | Not sent when the email format is invalid | High |
| TC-7 | Sent for less common valid email formats | Medium |
| TC-8 | Accented and special characters can be sent | Medium |
| TC-9 | Correct an invalid email and then send | Medium |

Left out because the story does not define them: maximum lengths, spaces-only fields, closing and reopening the form, and selecting Send twice.

TC-2 to TC-6 are expected to fail on the live site (D-14), and TC-9 will fail at step 1.

---

## 5. `qa_test_case_review`

**Verdict:** Approved with Minor Issues. Overall 80 (coverage 78, quality 82). No critical findings, 3 major, 3 minor.

| ID | Severity | Cases | Finding | Fix |
|---|---|---|---|---|
| R-001 | Major | TC-2 to 6, 9 | "Message not sent" cannot be observed directly | Check there is no confirmation and the form stays open with its values |
| R-002 | Major | Missing | Spaces-only fields are not tested (CON-1) | Add TC-10 |
| R-003 | Major | TC-6 | Double `@` and missing domain name are not tested | Add two values |
| R-004 | Minor | All | Cases do not name their requirement | Tag with CON IDs |
| R-005 | Minor | TC-8 | Script-like input is not checked for execution | Add to expected result |
| R-006 | Minor | Missing | Closing without sending is not tested | Add TC-11 |

---

## 6. Test cases uploaded to SpurQuality

All 11 are manual tests in the **Contact** folder, linked to DMKD-ST-022.

Preconditions:

- **DMKD-PC-001** "Home page open": TC-001
- **DMKD-PC-002** "Contact form open": TC-002 to 011

**NS** below means: no confirmation appears, and the form stays open with the entered values.

### DMKD-TC-001: Send a message with all fields valid (High, CON-3)

| Step | Action | Test data | Expected result |
|---|---|---|---|
| 1 | Select Contact | N/A | Email, name and message fields are shown |
| 2 | Enter email, name and message | qa.user@example.com / Test User / Is this phone unlocked? | Fields show the values |
| 3 | Send the message | N/A | "Thanks for the message!!" appears |

### DMKD-TC-002: Not sent when email is empty (High, CON-1)

| Step | Action | Test data | Expected result |
|---|---|---|---|
| 1 | Enter name and message, leave email empty | Test User / Hello | Fields show the values |
| 2 | Send the message | N/A | NS |

### DMKD-TC-003: Not sent when name is empty (High, CON-1)

| Step | Action | Test data | Expected result |
|---|---|---|---|
| 1 | Enter email and message, leave name empty | qa.user@example.com / Hello | Fields show the values |
| 2 | Send the message | N/A | NS |

### DMKD-TC-004: Not sent when message is empty (High, CON-1)

| Step | Action | Test data | Expected result |
|---|---|---|---|
| 1 | Enter email and name, leave message empty | qa.user@example.com / Test User | Fields show the values |
| 2 | Send the message | N/A | NS |

### DMKD-TC-005: Not sent when all fields are empty (High, CON-1)

| Step | Action | Test data | Expected result |
|---|---|---|---|
| 1 | Leave all fields empty | N/A | All fields are empty |
| 2 | Send the message | N/A | No confirmation appears and the form stays open |

### DMKD-TC-006: Not sent when the email format is invalid (High, CON-2)

Repeat for each email value.

| Step | Action | Test data | Expected result |
|---|---|---|---|
| 1 | Enter an invalid email, a name and a message | `abc`, `abc@`, `@example.com`, `a b@example.com`, `a@@example.com`, `user@.com`; Test User; Hello | Fields show the values |
| 2 | Send the message | N/A | NS |

### DMKD-TC-007: Sent for less common valid email formats (Medium, CON-2, CON-3)

Repeat for each email value.

| Step | Action | Test data | Expected result |
|---|---|---|---|
| 1 | Enter a valid email, a name and a message | `qa+tag@example.com`, `first.last@mail.example.co.uk`; Test User; Hello | Fields show the values |
| 2 | Send the message | N/A | "Thanks for the message!!" appears |

### DMKD-TC-008: Accented and special characters can be sent (Medium, CON-3)

| Step | Action | Test data | Expected result |
|---|---|---|---|
| 1 | Enter email, a name with an accent and apostrophe, and a message with symbols | qa.user@example.com / Zoë O'Brien / `<script>alert(1)</script> & "stock"` | Fields show the text exactly as typed |
| 2 | Send the message | N/A | "Thanks for the message!!" appears and no script runs |

### DMKD-TC-009: Correct an invalid email and then send (Medium, CON-2, CON-3)

| Step | Action | Test data | Expected result |
|---|---|---|---|
| 1 | Enter all fields with an invalid email and send | abc / Test User / Hello | NS |
| 2 | Correct the email | qa.user@example.com | Email field shows the new value |
| 3 | Send the message | N/A | "Thanks for the message!!" appears |

### DMKD-TC-010: Not sent when fields contain only spaces (Medium, CON-1)

Repeat for each field.

| Step | Action | Test data | Expected result |
|---|---|---|---|
| 1 | Put only spaces in one field and valid values in the other two | Three spaces; qa.user@example.com / Test User / Hello | Fields show the values |
| 2 | Send the message | N/A | NS |

### DMKD-TC-011: Closing the form does not send the message (Low, CON-3)

| Step | Action | Test data | Expected result |
|---|---|---|---|
| 1 | Enter all fields | qa.user@example.com / Test User / Hello | Fields show the values |
| 2 | Select Close | N/A | The form closes and no confirmation appears |

`qa_recommend_for_automation` picked **DMKD-TC-001** as the first candidate for automation (high-priority happy path).

---

## 7. Approving the tests

1. The first approval attempt failed for all 11: *"Status cannot be changed while the test case life cycle workflow is enabled for this project."* The block was not bypassed.
2. After the project settings were changed, the retry succeeded: all 11 moved from **Draft** to **Approved**.

This was a direct status change, so no reviewer has checked the cases in SpurQuality. If the workflow was turned off only for this, consider turning it back on.

---

## 8. Test plan

**DMKD-TP-001, "Contact Form Test Plan"** (status To Do)

- Contains all 11 test cases, DMKD-TC-001 to 011.
- Linked to story DMKD-ST-022 and epic DMKD-EP-007.
- Has a description covering objective, scope, out of scope and known risks.

### Problems met on the way

| Problem | What happened |
|---|---|
| Creating the plan failed twice with HTTP 400 | It worked with a shorter request that included the reporter and user names |
| Draft tests could not be linked | With the workflow on, only Approved tests can be added to a plan |
| Linking the epic also pulled in DMKD-ST-023 (About us video) | That story was removed from the plan |

---

## Open items

- Confirm with the product owner that the form stays open after a refused message (TC-002 to 006, 009, 010).
- Confirm that spaces count as empty (TC-010) and that the form has a Close button (TC-011).
- Define maximum lengths and double-Send behaviour before testing them.
- The test plan covers only the contact form. Other areas, such as cart and checkout, need test cases first.
