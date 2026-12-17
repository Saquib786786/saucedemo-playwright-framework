# BUG-001: problem_user sees the same image for all products

| Field | Value |
|---|---|
| Environment | https://www.saucedemo.com, Chromium, WebKit, iPhone 14 emulation |
| Severity | Medium |
| Priority | Low |
| Status | Open |

## Steps to reproduce
1. Open https://www.saucedemo.com
2. Login as `problem_user` / `secret_sauce`
3. Look at the product images on the inventory page

## Expected result
All 6 products show different images.

## Actual result
All 6 products show the same image (1 unique image `src` for 6 products).

## Evidence
Automated test: `tests/regression.spec.ts`, "problem_user: every product shows a unique image"
Result: Expected: 6, Received: 1

## Note
SauceDemo is a practice site and this user is intentionally broken. The report is written in standard Jira format for demonstration.