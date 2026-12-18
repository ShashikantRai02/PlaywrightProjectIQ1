import { test, expect } from "@playwright/test";
test("verify that webtable with pw filter", async ({ page }) => {
  await page.goto("https://awesomeqa.com/webtable.html");
  const helenrow = await page
    .locator("#customers tr ")
    .filter({ hasText: "Helen Bennett" });
  const country = await helenrow.locator("td").nth(2).innerText();
  console.log(`Helen Bennett is In-${country}`);
  await expect(helenrow.locator("td").nth(2)).toHaveText("UK");
});
