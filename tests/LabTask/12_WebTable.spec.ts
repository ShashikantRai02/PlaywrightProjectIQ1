import { test, expect } from "@playwright/test";
test.describe("webtable task", () => {
  test.beforeEach("Navigate to web table", async ({ page }) => {
    await page.goto("https://app.thetestingacademy.com/playwright/webtable");
  });
  test.afterEach("Closing the page", async ({ page }) => {
    await page.close();
  });

  test("Webtable", async ({ page }) => {
    await page
      .getByRole("searchbox", { name: "Search employee table" })
      .fill("Kabir");
    await page.getByRole("checkbox", { name: "Select Kabir.Khan" }).check();
    //await page.pause();
  });
});
