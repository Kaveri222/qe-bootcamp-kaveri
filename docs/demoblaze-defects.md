# Demoblaze: defects observed on the live site

Found while exploring https://www.demoblaze.com on 25 December 2026. Kept separate from the PRD, which describes intended behaviour.

| ID | Severity | Defect | How to reproduce |
|---|---|---|---|
| D-01 | Critical | An order succeeds with an empty cart, amount 0 USD | Open an empty cart → Place Order → enter a name and card → Purchase |
| D-02 | Critical | Any text is accepted as a card number; month, year, country and city are not checked | Enter `abc` as the card → Purchase |
| D-03 | High | The confirmation date is one month behind (25/11/2026 on 25 December 2026) | Place any order |
| D-04 | High | **Previous** shows a different first page: Samsung galaxy s6 is missing and Apple monitor 24 appears | Home → Next → Previous |
| D-05 | Low | **Previous** is shown on the first page | Open Home |
| D-06 | Low | Next and Previous stay visible on category views | Choose Monitors |
| D-07 | Low | Back from a product loses the category filter | Monitors → open a product → Back |
| D-08 | Medium | An unknown product shows "undefined" and "$undefined" with **Add to cart** | Open `/prod.html?idp_=999` |
| D-09 | High | A guest's cart does not appear after log in | Add as guest → log in → open Cart |
| D-10 | High | The full card number is shown on the confirmation | Place any order |
| D-11 | High | A one-character password is accepted | Sign up with password `p` |
| D-12 | Low | The add-to-cart alert reads "Product added" for guests and "Product added." when signed in | Compare both |
| D-13 | Medium | Separate messages reveal whether a username exists | Log in with an unknown user, then a wrong password |
| D-14 | Medium | Contact accepts an empty form and an invalid email, and reports success | Send the form blank |
