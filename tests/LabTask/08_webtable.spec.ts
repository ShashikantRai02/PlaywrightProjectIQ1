import { test, expect } from "@playwright/test";
test("click on checkbox", async ({ page }) => {
  await page.goto("https://app.thetestingacademy.com/playwright/webtable");
  await page
    .locator(
      '//table[@aria-label="Employee Management System table"]/tbody/tr[5]/td[1]',
    )
    .click();

  await page.pause();
});
