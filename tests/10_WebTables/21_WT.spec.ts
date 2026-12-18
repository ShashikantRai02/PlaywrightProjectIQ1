import { test, expect } from "@playwright/test";
test("verify the webtable ex1", async ({ page }) => {
  await page.goto("https://awesomeqa.com/webtable.html");
  const firspart = '//table[@id="customers"]/tbody/tr[';
  const secondpart = "]/td[";
  const thirdpart = "]";
  const row = await page.locator('//table[@id="customers"]/tbody/tr').count();
  const column = await page
    .locator('//table[@id="customers"]/tbody/tr[2]/td')
    .count();
  for (let i = 2; i <= row; i++) {
    for (let j = 1; j <= column; j++) {
      const dynamicpath = `${firspart}${i}${secondpart}${j}${thirdpart}`;
      const data = await page.locator(dynamicpath).innerText();
      if (data.includes("Helen Bennett")) {
        const countrypath = `${dynamicpath}/following-sibling::td`;
        const countryText = await page.locator(countrypath).innerText();
        console.log("======================");
        console.log(`Helen Bennett is in -${countryText}`);
      }
    }
  }
});
