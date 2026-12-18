import { test, expect } from "@playwright/test";
test("search Luca", async ({ page }) => {
  await page.goto(
    "https://app.thetestingacademy.com/playwright/tables/webtable",
  );
  
});
