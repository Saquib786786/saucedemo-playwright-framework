# Manual Test Cases

| ID | Title | Steps | Expected result | Automated |
|---|---|---|---|---|
| TC-001 | Valid login | Login with standard_user | Inventory page opens with 6 products | smoke.spec.ts |
| TC-002 | Locked-out user | Login with locked_out_user | Error message contains "locked out" | smoke.spec.ts |
| TC-003 | Invalid password | Login with wrong password | Error says credentials do not match | smoke.spec.ts |
| TC-004 | Add to cart | Click Add to cart on Backpack | Badge shows 1, button becomes Remove | regression.spec.ts |
| TC-005 | Remove from cart | Add, open cart, click Remove | Cart is empty | regression.spec.ts |
| TC-006 | Sort by price | Select Price (low to high) | Prices in ascending order | regression.spec.ts |
| TC-007 | Full checkout | Add item, checkout, fill details, finish | "Thank you" message shown | regression.spec.ts |
| TC-008 | Checkout validation | Leave first name empty, continue | "First Name is required" | regression.spec.ts |
| TC-009 | Cart persistence | Add item, refresh page | Badge still shows 1 | regression.spec.ts |
| TC-010 | problem_user images | Login as problem_user | Each product has a unique image (fails, known bug) | regression.spec.ts |