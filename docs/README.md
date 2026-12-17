# SauceDemo Playwright Framework

![Playwright Tests](https://github.com/Saquib786786/saucedemo-playwright-framework/actions/workflows/playwright.yml/badge.svg)

End-to-end test automation framework for [SauceDemo](https://www.saucedemo.com) built with **Playwright + TypeScript**, using Page Object Model, custom fixtures, tagged suites, network mocking, API tests and GitHub Actions CI.

## Tech stack

- Playwright, TypeScript, Node.js
- Page Object Model, custom fixtures
- GitHub Actions CI (smoke gate, then full suite), HTML report
- Browsers: Chromium, WebKit, iPhone 14 emulation

## Project structure

    pages/          Page Objects (Login, Inventory, Cart, Checkout)
    fixtures/       Custom fixtures (logged-in session)
    tests/          smoke, sanity, regression, mocking, api, mobile
    test-data/      users.json
    docs/           test cases, bug report
    playwright.config.ts

## What is covered

| Suite | Tag | What it checks |
|---|---|---|
| Smoke | `@smoke` | Login success, locked-out user, invalid password |
| Sanity | `@sanity` | Inventory shows 6 products, cart empty after login |
| Regression | `@regression` | Add/remove cart, sorting, checkout, validation, persistence |
| Network mocking | `@regression` | App works with all product images blocked |
| API | `@regression` | Restful-booker GET and POST |
| Mobile | `@mobile` | iPhone 14 viewport, add to cart |

## CI pipeline

On every push and pull request, GitHub Actions runs a **smoke job first**. If it passes, the **full suite** runs across Chromium, WebKit and iPhone 14 emulation. The HTML report is uploaded as an artifact.

![CI pipeline](docs/ci-run.png)

## How to run

    npm install
    npx playwright install
    npx playwright test

Run by tag (PowerShell: keep the quotes):

    npx playwright test --grep "@smoke"
    npx playwright test --grep "@regression" --project=chromium
    npx playwright show-report

## Bugs found

| Bug | Details |
|---|---|
| `problem_user` sees the same image on every product | 6 products, 1 unique image `src` (Expected 6, Received 1). Reproduced on Chromium, WebKit and iPhone 14 emulation. Tracked with `test.fail()`. See `docs/bug-report-sample.md` |

## Challenges and fixes

- **Flaky tests from slow network:** used `waitUntil: 'domcontentloaded'`, tuned timeouts, added retries.
- **Locator mismatch (`_` vs `-`):** read the error and page snapshot, then verified `data-test` values in DevTools.

## Author

Mohd Saquib Mohd Aarif | QA Tester | [LinkedIn](PASTE-YOUR-LINKEDIN-URL) | mohdsaquib0204@gmail.com