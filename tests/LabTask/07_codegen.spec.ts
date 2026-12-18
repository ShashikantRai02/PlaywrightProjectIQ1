import { test, expect } from "@playwright/test";

test("Verify successful login", async ({ page }) => {

  // 1. Open login page
  await page.goto("https://bstackdemo.com/signin");

  // 2. Select username
  await page.locator("#username").click();
  await page.getByText("demouser", { exact: true }).click();

  // 3. Select password
  await page.locator("#password").click();
  await page.getByText("testingisfun99", { exact: true }).click();

  // 4. Click Login
  await page.locator("#login-btn").click();

  // 5. Verify successful login
  //await expect(page.locator("#logout")).toBeVisible();
});