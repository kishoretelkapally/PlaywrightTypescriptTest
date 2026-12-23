# Playwright + TypeScript: Two-store framework

This starter framework automates the same business flow in two applications while keeping their selectors and page behavior separate.

## Architecture

- `pages/saucedemo` — SauceDemo page objects and selectors
- `pages/rahulshetty` — Rahul Shetty Academy page objects and selectors
- `utils` — shared workflow/helper functions
- `tests` — separate end-to-end specs
- `config` — test data and environment-specific configuration

## Prerequisites

- Node.js 18+
- npm
- Your own Rahul Shetty Academy practice account

## Setup

```bash
npm install
npx playwright install
cp .env.example .env
```

Edit `.env` and set `RAHUL_EMAIL` and `RAHUL_PASSWORD`.

## Run

```bash
# Both environments
npm test

# Only SauceDemo
npm run test:sauce

# Only Rahul Shetty Academy
npm run test:rahul

# Browser visible
npm run test:headed

# TypeScript validation
npm run typecheck

# HTML report
npm run report
```

## CI/CD

The project includes pipelines for [GitHub Actions](.github/workflows/playwright.yml) and Jenkins (`Jenkinsfile`). Both install the Chromium browser, run the full test suite, and retain Playwright reports.

- **GitHub Actions:** Runs on pushes, pull requests, and manual dispatch. Add repository Actions secrets named `RAHUL_EMAIL`, `RAHUL_PASSWORD`, `SAUCEDEMO_USERNAME`, and `SAUCEDEMO_PASSWORD`. Keep the account values in Actions secrets, not in the repository.
- **Jenkins:** Use a Linux agent with Docker Pipeline support. Add username/password credentials with IDs `rahul-test-account` and `sauce-demo-test-account`, containing the respective test account credentials.

The Rahul Shetty Academy tests require a valid account; configure these credentials before running the pipelines.

## Test flow

Both tests execute:

1. Open application
2. Login
3. Add product to cart
4. Open cart
5. Start checkout
6. Enter checkout information
7. Place/finish order
8. Assert confirmation

## Important notes

- Supply SauceDemo credentials through a local `.env` file or CI secret store; do not check them into Git.
- Rahul Shetty Academy requires a valid account. Do not commit credentials; keep them in `.env`.
- The two sites have different checkout journeys. SauceDemo asks for first name, last name and postal code. The Rahul Shetty Academy client app commonly asks for a country during checkout and then a place-order action.
- These are starter selectors based on the commonly used practice-app UI. Training sites can change their markup. If a locator fails, inspect the live DOM and update only the relevant Page Object.
- Rahul Shetty Academy may apply product availability, login, or backend restrictions. Use a test account and a disposable practice order only.
