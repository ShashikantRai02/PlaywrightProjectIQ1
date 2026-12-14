# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 07_Session_Storage\16_TestWingifyDashboard.spec.ts >> go directly to dashboard — Test3
- Location: tests\07_Session_Storage\16_TestWingifyDashboard.spec.ts:25:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://app.wingify.com/#/dashboard/get-started?accountId=1315884", waiting until "load"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic:
    - main "Setup content"
  - main "Application main content" [ref=e3]:
    - generic [ref=e8]:
      - img "Wingify Logo - Loading" [ref=e10]
      - status [ref=e11]:
        - text: Loading
        - generic [aria-hidden] [ref=e12]: ...
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | test.use({
  3  |   storageState: "./user-session.json",
  4  |   screenshot: "only-on-failure",
  5  | });
  6  | test("go directly to dashboard — Test1", async ({ page }) => {
  7  |   await page.goto(
  8  |     "https://app.wingify.com/#/dashboard/get-started?accountId=1315884",
  9  |   );
  10 |   await expect(page).toHaveURL(/dashboard/);
  11 |   console.log("Dashboard loaded- no login needed ✅");
  12 |   await page.waitForTimeout(3000);
  13 |   // await page.pause();
  14 | });
  15 | test("go directly to dashboard — Test2", async ({ page }) => {
  16 |   await page.goto(
  17 |     "https://app.wingify.com/#/dashboard/get-started?accountId=1315884",
  18 |   );
  19 |   await expect(page).toHaveURL(/dashboard/);
  20 |   console.log("Dashboard loaded- no login needed ✅");
  21 |   await page.waitForTimeout(3000);
  22 | 
  23 |   // await page.pause();
  24 | });
  25 | test("go directly to dashboard — Test3", async ({ page }) => {
> 26 |   await page.goto(
     |              ^ Error: page.goto: Test timeout of 30000ms exceeded.
  27 |     "https://app.wingify.com/#/dashboard/get-started?accountId=1315884",
  28 |   );
  29 |   await expect(page).toHaveURL(/dashboard/);
  30 |   console.log("Dashboard loaded- no login needed ✅");
  31 |   await page.waitForTimeout(3000);
  32 | 
  33 |   // await page.pause();
  34 | });
  35 | 
```