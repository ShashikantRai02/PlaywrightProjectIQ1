import { test, expect, Locator } from "@playwright/test";
const URL = "https://simplemaps.com/svg/country/in";
test("Verify svg elements", async ({ page }) => {
  await page.goto(URL);

  const states: Locator[] = await page
    .locator('//div[@id="admin1_map_inner"]/*[name()="svg"]/*[name()="path"]')
    .all();
  for (let state of states) {
    console.log(await state.getAttribute("class"));
    const classOfState = await state.getAttribute("class");
    if (classOfState?.includes("INTR")) {
      await state.click();
    }
  }
  await page.waitForTimeout(5000);
});
