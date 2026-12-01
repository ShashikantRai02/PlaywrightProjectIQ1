import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com/");
  await expect(
    page.getByRole("link", { name: "Tricentis Demo Web Shop" }),
  ).toBeVisible();
  //   await page.locator('html').click();
  await expect(page.locator("body")).toContainText("Welcome to our store");
});
