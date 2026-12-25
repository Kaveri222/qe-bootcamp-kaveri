# Product Requirements Document: Demoblaze "Product Store"

| | |
|---|---|
| **Product** | Demoblaze, an online electronics store |
| **Owner** | Product Owner |
| **Status** | Draft for design and engineering kickoff |
| **Release** | Version 1.0 |
| **Platform** | Web, on desktop, tablet and mobile |

## 1. Vision

Buying a phone, laptop or monitor online should be quick and clear. A first-time visitor should be able to find a device, understand what it costs and order it within a couple of minutes, without having to create an account.

## 2. The problem

Shoppers who already know what kind of device they want are made to work for it. Large marketplaces bury products under filters and promotions, and many insist on registration before checkout. Our shoppers want to pick a category, compare a few options with clear prices and buy.

## 3. Goals

| Goal | How we will know (first 90 days) |
|---|---|
| Products are easy to find | A shopper reaches any product in three clicks or fewer |
| Buying is quick | Median time from landing to order is under 4 minutes |
| Interest turns into orders | 40% of carts become completed orders |
| Shoppers can trust the price | No difference between the price shown and the amount charged |

## 4. Who we are building for

| Persona | What they want |
|---|---|
| **Priya, the guest shopper** | To buy a phone today without creating another account |
| **Marcus, the returning customer** | To log in and find his cart as he left it |
| **Elena, the careful researcher** | To read about a product and ask a question before buying |

## 5. Scope

**In version 1.0**
- A catalog of phones, laptops and monitors, browsable by category
- Product pages
- A cart and a single-step checkout, for guests and registered users
- Optional sign up and log in
- A contact form and an About us video

**Not in version 1.0**
- Search, sorting and price or brand filters
- Real payment processing, shipping and tax calculation
- Order history and email confirmations
- Quantity selector and stock levels
- Product reviews and wish lists
- Password reset and social log in

## 6. Key user journeys

| Journey | Flow | Priority |
|---|---|---|
| Buy as a guest | Home → product → Add to cart → Cart → Place Order → Purchase → confirmation | P0 |
| Browse by category | Home → category → product | P0 |
| Manage the cart | Cart → review → remove an item → check the total | P0 |
| Register and return | Sign up → Log in → shop → Log out → Log in again | P1 |
| Get in touch | Contact → write a message → Send | P2 |

## 7. Functional requirements

What the store must do.

**P0** is required to launch, **P1** should be in the launch, **P2** can follow if needed.

### 7.1 Finding your way around

*As a shopper, I want the same navigation everywhere, so that I never feel lost.*

| ID | Requirement | Priority |
|---|---|---|
| NAV-1 | Every page shows the logo, the "PRODUCT STORE" name and links to Home, Contact, About us, Cart, Log in and Sign up | P0 |
| NAV-2 | Once logged in, Log in and Sign up give way to "Welcome <username>" and Log out | P0 |
| NAV-3 | The logo and Home return the shopper to the full catalog | P0 |
| NAV-4 | The home page features selected products in a three-slide carousel with previous and next controls | P2 |
| NAV-5 | Every page has a footer with an About Us summary, contact details and copyright notice | P1 |

Footer contact details: 2390 El Camino Real, +440 123456, demo@blazemeter.com.

### 7.2 Browsing the catalog

*As a shopper, I want to narrow the catalog to the kind of device I need, so that I can compare relevant options.*

| ID | Requirement | Priority |
|---|---|---|
| CAT-1 | Each product card shows an image, name, price and short description, and opens the product page | P0 |
| CAT-2 | The shopper can show only Phones, Laptops or Monitors | P0 |
| CAT-3 | Selecting "Categories" shows the full catalog again | P1 |
| CAT-4 | The catalog shows 9 products per page, with Previous and Next | P1 |
| CAT-5 | Previous and Next appear only when there is a page to go to | P2 |
| CAT-6 | Going forward and back through pages shows the same products in the same order | P1 |
| CAT-7 | Returning from a product keeps the shopper's category and page | P1 |

### 7.3 Product page

*As a shopper, I want to see what a product is and what it costs, so that I can decide with confidence.*

| ID | Requirement | Priority |
|---|---|---|
| PDP-1 | The page shows a large image, name, price marked "*includes tax" and full description | P0 |
| PDP-2 | "Add to cart" adds one unit and confirms with "Product added" | P0 |
| PDP-3 | Adding the same product again adds another line to the cart | P1 |
| PDP-4 | A link to a product that doesn't exist shows "Product not found" and a way back to Home | P2 |

### 7.4 Cart

*As a shopper, I want to check what I'm about to buy, so that there are no surprises.*

| ID | Requirement | Priority |
|---|---|---|
| CRT-1 | The cart lists each item with its picture, name, price and a Delete action | P0 |
| CRT-2 | The total always equals the sum of the item prices | P0 |
| CRT-3 | Deleting an item updates the list and total straight away | P0 |
| CRT-4 | The cart is kept when the page is reloaded | P0 |
| CRT-5 | A registered user's cart is there when they log in again | P1 |
| CRT-6 | Items added as a guest move into the account at log in | P1 |
| CRT-7 | An empty cart says "Your cart is empty" and links back to the catalog | P2 |

### 7.5 Checkout

*As a shopper, I want to order in one short form, so that I can finish quickly and know it worked.*

| ID | Requirement | Priority |
|---|---|---|
| ORD-1 | "Place Order" is available only when the cart has at least one item | P0 |
| ORD-2 | The order form shows the total and asks for Name, Country, City, Credit card, Month and Year | P0 |
| ORD-3 | Name and Credit card are required; if either is missing, show "Please fill out Name and Creditcard." | P0 |
| ORD-4 | The card number must be a valid card number, and any expiry month and year entered must not be in the past | P0 |
| ORD-5 | Errors are explained next to the field, and what the shopper has typed is kept | P1 |
| ORD-6 | Success shows "Thank you for your purchase!" with the order ID, amount, name and today's date | P0 |
| ORD-7 | The confirmation shows only the last four digits of the card | P0 |
| ORD-8 | Selecting OK returns to Home with an empty cart | P0 |
| ORD-9 | One purchase creates one order, even if the button is selected twice | P0 |

### 7.6 Accounts

*As a returning customer, I want an account, so that my cart is waiting for me.*

| ID | Requirement | Priority |
|---|---|---|
| ACC-1 | Sign up asks for a username and password, both required | P1 |
| ACC-2 | Passwords have at least 8 characters | P1 |
| ACC-3 | A successful sign up shows "Sign up successful." | P1 |
| ACC-4 | A username that is taken shows "This user already exists." | P1 |
| ACC-5 | A successful log in greets the user by name | P1 |
| ACC-6 | A failed log in shows "Incorrect username or password." without saying which was wrong | P1 |
| ACC-7 | Log out returns to Home | P1 |
| ACC-8 | Creating an account is never required to buy | P0 |

### 7.7 Contact and About us

*As a visitor, I want to ask a question and learn who I'm buying from, so that I can trust the store.*

| ID | Requirement | Priority |
|---|---|---|
| CON-1 | The contact form asks for email, name and message, all required | P2 |
| CON-2 | The email address format is checked before sending | P2 |
| CON-3 | A sent message is confirmed with "Thanks for the message!!" | P2 |
| ABT-1 | About us opens a video with play, pause, volume and full screen controls, and can be closed | P2 |

## 8. Non-functional requirements

How well the store must do it.

### 8.1 Performance

| ID | Requirement | Priority |
|---|---|---|
| PERF-1 | Products appear within 3 seconds on a typical broadband or 4G connection | P1 |

### 8.2 Security

| ID | Requirement | Priority |
|---|---|---|
| SEC-1 | All traffic is encrypted | P0 |
| SEC-2 | Passwords are stored securely and never in a readable or reversible form | P0 |
| SEC-3 | Full card numbers are never stored or displayed | P0 |
| SEC-4 | A logged-in session is protected from being read or reused by others | P0 |

### 8.3 Privacy

| ID | Requirement | Priority |
|---|---|---|
| PRIV-1 | We collect only what an order or a reply needs | P1 |
| PRIV-2 | Shoppers are told how their information is used | P1 |

### 8.4 Usability and accessibility

| ID | Requirement | Priority |
|---|---|---|
| USE-1 | Every journey works on a 375 px wide screen with no sideways scrolling | P0 |
| USE-2 | On small screens, navigation collapses into a menu | P1 |
| USE-3 | The store meets WCAG 2.1 level AA, including keyboard use, image descriptions and labelled form fields | P1 |

### 8.5 Compatibility

| ID | Requirement | Priority |
|---|---|---|
| COMP-1 | The store works on current versions of Chrome, Edge, Firefox and Safari | P0 |

### 8.6 Reliability

| ID | Requirement | Priority |
|---|---|---|
| REL-1 | The store is available 99.5% of the time | P1 |

## 9. Acceptance criteria for the essential journeys

**Browse by category**
- Given I am on Home, when I choose Laptops, then I see only laptops.
- Given I am viewing a category, when I choose Categories, then I see the full catalog.

**Manage the cart**
- Given I am on a product page, when I add the product, then my cart lists it and the total equals its price.
- Given I have two items, when I delete one, then only the other remains and the total updates.

**Check out**
- Given my cart is empty, when I open it, then I cannot place an order.
- Given I have items, when I purchase without a name or card number, then I am asked to fill them in and no order is created.
- Given I have items and enter valid details, when I purchase, then I see the confirmation with the cart total and today's date, and my cart is emptied.

## 10. Release plan

| Milestone | Delivers |
|---|---|
| 1. Browse | Navigation, home page, categories, paging, product pages, footer |
| 2. Buy | Cart, checkout and order confirmation |
| 3. Return | Sign up, log in, log out and saved carts |
| 4. Engage and polish | Contact, About us video, accessibility and performance checks |

**Ready to launch when** all P0 requirements are accepted, the essential journeys pass end to end, and no critical or high severity defects are open.

## 11. Risks and open questions

| Item | Decision needed |
|---|---|
| Orders are not paid for in version 1.0 | When do we add a payment provider, and what do we tell shoppers meanwhile? |
| No stock levels, so shoppers could order something unavailable | How will the team handle these orders? |
| No password reset | How do locked-out customers get help? |
| Contact messages need an owner | Who replies, and how quickly? |

## Appendix: launch catalog

Fifteen products. Prices are in US dollars and include tax.

| Phones | Price | Laptops | Price | Monitors | Price |
|---|---|---|---|---|---|
| Samsung galaxy s6 | $360 | Sony vaio i5 | $790 | Apple monitor 24 | $400 |
| Nokia lumia 1520 | $820 | Sony vaio i7 | $790 | ASUS Full HD | $230 |
| Nexus 6 | $650 | MacBook air | $700 | | |
| Samsung galaxy s7 | $800 | Dell i7 8gb | $700 | | |
| Iphone 6 32gb | $790 | 2017 Dell 15.6 Inch | $700 | | |
| Sony xperia z5 | $320 | MacBook Pro | $1,100 | | |
| HTC One M9 | $700 | | | | |
