import { expect, test } from "@playwright/test";
test("", async ({ page }) => {
  await page.goto("https://app.thetestingacademy.com/playwright/webtable");
  await page
    .locator('//td[text()="Rohan.Mehta"]/preceding-sibling::td/input')
    .click();
  /* await page
    .locator('tr:has(td:text("Kabir.Khan"))')
    .locator("input")
    .first()
    .click(); */
  await page.waitForTimeout(5000);
});
