# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 15_Shadow_DOM\41_Shadow_DOM.spec.ts >> verify the shadow DOM
- Location: tests\15_Shadow_DOM\41_Shadow_DOM.spec.ts:3:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: getByTestId('card-inside-status')
Timeout: 5000ms
- Expected  - 1
+ Received  + 5

- pramod@thetestingacdemy.com
+ {
+   "email": "pramod@thetestingacdemy.com",
+   "passwordLength": 10,
+   "when": "3:57:41 PM"
+ }

Call log:
  - Expect "toHaveText" getByTestId('card-inside-status') with timeout 5000ms
  - waiting for getByTestId('card-inside-status')
    14 × locator resolved to <div class="status" data-testid="card-inside-status">{↵  "email": "pramod@thetestingacdemy.com",↵  "pa…</div>
       - unexpected value "{
  "email": "pramod@thetestingacdemy.com",
  "passwordLength": 10,
  "when": "3:57:41 PM"
}"

```

```yaml
- text: "{ \"email\": \"pramod@thetestingacdemy.com\", \"passwordLength\": 10, \"when\": \"3:57:41 PM\" }"
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | const URL = "https://app.thetestingacademy.com/playwright/widgets/shadow-dom";
  3  | test("verify the shadow DOM", async ({ page }) => {
  4  |   await page.goto(URL);
  5  |   const card = page.getByTestId("card-account-card");
  6  |   await card
  7  |     .locator('input[name="email"]')
  8  |     .fill("student@thetestingacademy.com");
  9  |   await card.locator('input[name="password"]').fill("pw");
  10 |   await card.getByTestId("card-account-submit").click();
  11 |   await expect(page.getByTestId("card-account-status")).toContainText(
  12 |     "student@thetestingacademy.com",
  13 |   );
  14 |   //   2
  15 |   const cart = page.getByTestId("counter-cart");
  16 |   await cart.getByRole("button", { name: "Increment" }).click();
  17 |   await cart.getByRole("button", { name: "Increment" }).click();
  18 |   await expect(cart.getByTestId("counter-value")).toHaveText("5");
  19 |   // 3
  20 |   page.getByTestId("nested-host");
  21 |   await page
  22 |     .getByTestId("card-inside-email")
  23 |     .fill("pramod@thetestingacdemy.com");
  24 |   await page.getByTestId("card-inside-password").fill("pramod@123");
  25 |   await page.getByTestId("card-inside-submit").click();
  26 |   await page.waitForTimeout(5000);
> 27 |   await expect(page.getByTestId("card-inside-status")).toHaveText(
     |                                                        ^ Error: expect(locator).toHaveText(expected) failed
  28 |     "pramod@thetestingacdemy.com",
  29 |   );
  30 | 
  31 |   // await page.pause();
  32 | });
  33 | 
```