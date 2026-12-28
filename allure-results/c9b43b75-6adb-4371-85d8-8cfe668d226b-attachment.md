# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LabTask\11_AutomateOrangehrm.spec.ts >> Orange HRM
- Location: tests\LabTask\11_AutomateOrangehrm.spec.ts:2:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'PIM' })

```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | test("Orange HRM", async ({ page }) => {
  3  |   await page.goto(
  4  |     "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  5  |   );
  6  |   await page.getByRole("textbox", { name: "Username" }).fill("Admin");
  7  |   await page.getByRole("textbox", { name: "Password" }).fill("admin123");
  8  |   await page.getByRole("button", { name: "Login" }).click();
> 9  |   await page.getByRole("link", { name: "PIM" }).click();
     |                                                 ^ Error: locator.click: Test timeout of 30000ms exceeded.
  10 |   await page.getByRole("button", { name: "Add" }).click();
  11 |   await page.getByRole("textbox", { name: "First Name" }).fill("shashikant");
  12 |   await page.getByRole("textbox", { name: "Last Name" }).fill("Rai");
  13 |   await page.getByRole("button", { name: "Save" }).click();
  14 |   await page.getByRole("link", { name: "PIM" }).click();
  15 |   await page
  16 |     .getByRole("textbox", { name: "Type for hints..." })
  17 |     .first()
  18 |     .fill("shashi");
  19 |   await page.getByRole("button", { name: "Search" }).click();
  20 |   await page
  21 |     .locator(
  22 |       "div:nth-child(3) > .oxd-table-row > div:nth-child(9) > .oxd-table-cell-actions > button:nth-child(2)",
  23 |     )
  24 |     .click();
  25 |   await expect(page.getByText("Are you Sure?")).toHaveText("Are you Sure?");
  26 |   await page.pause();
  27 | });
  28 | 
```