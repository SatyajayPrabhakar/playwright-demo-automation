# Playwright Automation Framework — SauceDemo

## Tech Stack
- Playwright
- TypeScript
- Page Object Model (POM)
- Fixtures

## Project Structure
pages/          → Page Object classes

SauceDemo/      → Test files

fixtures.ts     → Shared fixtures

## Test Coverage
- Login with valid credentials
- Invalid login error message
- Add items to cart
- Cart contents verification
- Remove item from cart
- Cancel checkout
- Checkout process with price validation

## How to Run
npm install
npx playwright test

## View Report
npx playwright show-report
