import { test, expect, Locator } from "@playwright/test";
const URL = "https://simplemaps.com/svg/country/in";
test("Verify the svg elements", async ({ page }) => {
  await page.goto(URL);
  let allStates: Locator[] = await page.locator("path").all();
  for (let state of allStates) {
    const className = await state.getAttribute("class");
    if (className?.endsWith("UP")) {
      await state.click();
      console.log("Clicked on UP");
    }
  }
  await page.waitForTimeout(5000);
});
