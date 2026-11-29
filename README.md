# Cypress UI and API tests

[![Tests](https://github.com/avostretsov/cypress-ui-api-tests/actions/workflows/tests.yml/badge.svg)](https://github.com/avostretsov/cypress-ui-api-tests/actions/workflows/tests.yml)

Two small, complete test suites against public demo systems:

- **UI:** Cypress end-to-end tests for the [Sauce Labs demo store](https://www.saucedemo.com): login, the
  product list, the cart and checkout.
- **API:** a Postman collection, run headless with Newman, against the
  [Swagger Petstore API](https://petstore.swagger.io): one pet's full life cycle from create to delete.

Both run in GitHub Actions on every push and once a week, so a change in either demo system shows up as a
failing run.

## What is covered

| Suite | Spec | Checks |
|---|---|---|
| UI | `login.cy.js` | Every missing or wrong combination of username and password shows the right error; valid login lands on Products |
| UI | `inventory.cy.js` | Every product has a .jpg image, name, description and $ price; every Add to cart button works and the cart badge counts them |
| UI | `shopping-cart.cy.js` | The cart shows quantity, name, description, price, Continue shopping and Remove; Checkout opens step one |
| UI | `checkout.cy.js` | First name, last name and postal code are each required, with the right error; a complete form finishes the order |
| API | `P-Store` collection | Create a pet, set it to pending, find it by id, set it to sold, find it by status, delete it, checking status code, response time and the pet's fields at each step |

## How it is built

- **Custom commands** (`cypress/support/commands.js`) for login, error checks and "add the first item if
  it isn't in the cart", so specs read as steps rather than selectors.
- **Generated test data** with Faker for checkout names and postal codes.
- **Reusable API checks:** status code, response time and pet-field checks are written once at collection
  level and called from each request.
- **Chained API requests with fresh data:** each run creates a pet with a new id, name and photo, saved in
  collection variables for the requests that follow.
- **Reports:** Mochawesome HTML for the UI run and Newman htmlextra for the API run, both kept as CI
  artifacts.
- **Run order:** each spec logs in once and its tests build on each other (cart, then checkout), so test
  isolation is turned off and a failed test is retried once in CI.

## Run it

Needs Node.js 20 or later.

```bash
npm install
npm test          # API, then UI
npm run api       # API tests only, report in newman/report.html
npm run ui        # UI tests only, report in cypress/reports/report.html
npm run ui:open   # Cypress interactive runner
```

The UI suite logs in with the store's published demo account (`standard_user` / `secret_sauce`), set in
`cypress.env.json`. In a real project that file would hold private credentials and stay out of git.

To review the API tests in Postman, import `postman/P-Store.postman_collection.json` and set an environment
variable `host` to `https://petstore.swagger.io/v2`.

## Notes

Written in 2022 against Cypress 9 and updated in 2026 to Cypress 13, current Faker and Newman 6.
