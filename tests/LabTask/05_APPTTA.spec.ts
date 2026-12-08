import { test, expect } from "@playwright/test";
test("Test", async ({ page }) => {
  await page.goto(
    "https://app.thetestingacademy.com/playwright/multiple_element_filter",
  );

  await page.locator("#email").fill("shashi1@gmail.com");
  await page.locator("#password").fill("abc123455");
  await page.locator('button[data-testid="login-button"]').click();
  //   await page.pause();
});
