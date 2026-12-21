# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 12_iframe_windows\32_Windows.spec.ts >> window switching in playwright
- Location: tests\12_iframe_windows\32_Windows.spec.ts:11:1

# Error details

```
Error: page.waitForEvent: Test ended.
=========================== logs ===========================
waiting for event "popup"
============================================================
```

# Test source

```ts
  1  | //Test Scenario
  2  | // Practice URL: https://the-internet.herokuapp.com/windows
  3  | // 1. Open the application.
  4  | // 2. Click on Click Here.
  5  | // 3. A new window opens.
  6  | // 4. Verify the text New Window.
  7  | // 5. Close the child window.
  8  | // 6. Return to the parent window.
  9  | // 7. Verify the text Opening a new window.
  10 | import { test, expect } from "@playwright/test";
  11 | test("window switching in playwright", async ({ page }) => {
  12 |   // Step 1 - Open the parent window
  13 |   await page.goto("https://the-internet.herokuapp.com/windows");
  14 |   //   Step 2 - Listen for the new window
> 15 |   const newPagePromise = page.waitForEvent("popup");
     |                               ^ Error: page.waitForEvent: Test ended.
  16 |   //    Step 3 - Click the link
  17 |   await page.getByRole("link", { name: "Click Here" }).click();
  18 | });
  19 | 
```