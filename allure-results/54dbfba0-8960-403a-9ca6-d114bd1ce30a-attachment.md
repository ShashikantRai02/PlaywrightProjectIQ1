# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LabTask\06_StackDemo.spec.ts >> stackdemo
- Location: tests\LabTask\06_StackDemo.spec.ts:2:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByText('testingisfun99', { exact: true })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e6]:
    - img "BrowserStack" [ref=e8]
    - generic [ref=e9]:
      - generic [ref=e10]:
        - generic [ref=e11]:
          - generic [ref=e12]: option demouser, selected.
          - generic [ref=e13]: option demouser focused, 0 of 1. 5 results available. Use Up and Down to choose options, press Enter to select the currently focused option, press Escape to exit the menu, press Tab to select the option and exit the menu.
        - generic [ref=e15]:
          - generic [ref=e16]: demouser
          - textbox [active] [ref=e19]
        - generic [ref=e27]:
          - generic [ref=e29]:
            - generic [ref=e30]: Accepted usernames are
            - generic [ref=e31]: "5"
          - generic [ref=e32]:
            - generic [ref=e33]: demouser
            - generic [ref=e34]: image_not_loading_user
            - generic [ref=e35]: existing_orders_user
            - generic [ref=e36]: fav_user
            - generic [ref=e37]: locked_user
      - generic [ref=e40]:
        - generic [ref=e41]: Select Password
        - textbox [ref=e44]
      - button "Log In" [ref=e50] [cursor=pointer]
  - alert [ref=e51]
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | test("stackdemo", async ({ page }) => {
  3  |   await page.goto("https://bstackdemo.com/signin");
  4  |   await page
  5  |     .locator("div")
  6  |     .filter({ hasText: /^Select Username$/ })
  7  |     .nth(1)
  8  |     .click();
  9  |   await page.getByText("demouser", { exact: true }).click();
  10 |   await page.locator("#react-select-2-input").click();
> 11 |   await page.getByText("testingisfun99", { exact: true }).click();
     |                                                           ^ Error: locator.click: Test timeout of 30000ms exceeded.
  12 |   await page.getByRole("button", { name: "Log In" }).click();
  13 |   /* await page.locator("#username").click();
  14 |   //await page.locator("form div").nth(10).click();
  15 |   // check dropdown options are visible
  16 |   await expect(page.locator('div[class=" css-26l3qy-menu"] div')).toBeVisible();
  17 |   // capturing the options
  18 |   const option = page.locator('div[class=" css-26l3qy-menu"] div');
  19 |   // count number of options
  20 |   const count = await option.count();
  21 |   console.log("Number of options in a dropdown:", count);
  22 |   // Get text of all the options
  23 |   const optiontext = await option.allTextContents();
  24 |   console.log("Dropdown options:", optiontext);
  25 |   //await page.waitForTimeout(10000);
  26 |   //await page.locator("#react-select-2-option-0-0").fill("demouser");
  27 |  */
  28 |   await page.pause();
  29 | });
  30 | 
```