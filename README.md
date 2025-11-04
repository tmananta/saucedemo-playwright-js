# SauceDemo Playwright Automation

This repository contains Playwright (JavaScript) automation for https://www.saucedemo.com fulfilling the user's 3 test scenarios and a sequential run.

## Features
- Page Object Model (POM)
- Allure reporting (`allure-playwright`)
- Separate tests for the 3 scenarios and one sequential test that runs them in order

## Prerequisites
- Node.js 18+ installed
- npm
- (Optional) Allure commandline for local report generation: `npm i -g allure-commandline`

## Install
```bash
git clone <repo-url>
cd saucedemo-playwright-js
npm install
npx playwright install --with-deps
```

## Run tests
Run all tests:
```bash
npm test
```

Run with headed browser (for debugging):
```bash
npm run test:headed
```

## Generate Allure report locally
1. Ensure `allure-commandline` is available (install globally or rely on npx):
   ```bash
   npm i -g allure-commandline
   ```
2. Run tests (this will populate `allure-results`):
   ```bash
   npm test
   ```
3. Generate report:
   ```bash
   npm run allure:generate
   ```
4. Open it:
   ```bash
   npm run allure:open
   ```


## Test scenarios implemented
1. **Q1 (20 marks)**: Try login with `locked_out_user` and verify the error message.
2. **Q2 (50 marks)**: Login with `standard_user`, reset app state, add 3 items, checkout, verify product names and total, finish purchase, verify success message, reset app state and logout.
3. **Q3 (30 marks)**: Login with `performance_glitch_user`, reset app state, filter by name Z->A, add first product, checkout, verify product names and total, finish purchase, verify success message, reset app state and logout.
4. Each scenario is runnable separately and there is a `sequential.spec.js` that runs them in order.

