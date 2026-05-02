# Playwright POM Automation Framework

A UI test automation framework built with Playwright and JavaScript,
following the Page Object Model (POM) design pattern.

## Tech Stack

- Playwright (JavaScript)
- Page Object Model (POM)
- Node.js

## Project Structure

playwright-project/
├── pages/             # Page Object classes
│   ├── LoginPage.js
│   ├── ProductPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── tests/             # Test files
│   ├── login.test.js
│   ├── cart.test.js
│   └── checkout.test.js
├── utils/
│   └── testData.js    # Centralised test data
└── playwright.config.js

## Test Coverage

| Test File | Test Cases |
|---|---|
| login.test.js | Valid login, Invalid password, Empty fields |
| cart.test.js | Add to cart, Verify cart contents |
| checkout.test.js | End-to-end checkout flow |

## How To Run

Install dependencies:
```bash
npm install
npx playwright install
```

Run all tests:
```bash
npx playwright test
```

Run a specific file:
```bash
npx playwright test tests/login.test.js
```

Run in headed mode (see browser):
```bash
npx playwright test --headed
```

## Key Concepts Applied

- Page Object Model — each page has its own class, locators defined once
- Centralised test data — all test data in utils/testData.js
- beforeEach hooks — shared setup runs automatically before each test
- Assertions — every test verifies expected outcomes