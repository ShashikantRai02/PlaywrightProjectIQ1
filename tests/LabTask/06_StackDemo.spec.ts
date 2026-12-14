import { test, expect } from "@playwright/test";
test("stackdemo", async ({ page }) => {
  await page.goto("https://bstackdemo.com/signin");
  await page
    .locator("div")
    .filter({ hasText: /^Select Username$/ })
    .nth(1)
    .click();
    page.getByText("")
  /* await page.locator("#username").click();
  //await page.locator("form div").nth(10).click();
  // check dropdown options are visible
  await expect(page.locator('div[class=" css-26l3qy-menu"] div')).toBeVisible();
  // capturing the options
  const option = page.locator('div[class=" css-26l3qy-menu"] div');
  // count number of options
  const count = await option.count();
  console.log("Number of options in a dropdown:", count);
  // Get text of all the options
  const optiontext = await option.allTextContents();
  console.log("Dropdown options:", optiontext);
  //await page.waitForTimeout(10000);
  //await page.locator("#react-select-2-option-0-0").fill("demouser");
 */
  await page.pause();
});
