import { test, expect, Locator } from "@playwright/test";
const URL = "https://www.flipkart.com/search";
test("verify the svg elements", async ({ page }) => {
  await page.goto(URL);
  await page.locator('input[name="q"]').fill("macmini");
  const svgElements: Locator = await page.locator("svg");
  await svgElements.first().click();
  //   await page.waitForLoadState("networkidle");
  await page.waitForTimeout(5000);
  const titleResult: Locator = page.locator(
    '//div[contains(@data-id,"CPU") or contains(@data-id,"MPC") ]/div/a[2]',
  );
  for (let i = 0; i < (await titleResult.count()); i++) {
    const title: string | null = await titleResult.nth(i).textContent();
    console.log(title);
  }
  await page.pause();
});
