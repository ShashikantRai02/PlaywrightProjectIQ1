import { test, expect } from "@playwright/test";
test.describe("LoginTC", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://practicetestautomation.com/practice-test-login/");
  });

  test("Login test", async ({ page }) => {
    //await page.goto("https://practicetestautomation.com/practice-test-login/");
    await page.getByLabel("Username", { exact: true }).fill("student");
    await page.getByLabel("Password", { exact: true }).fill("Password123");
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(
      page.getByText("Logged In Successfully", { exact: true }),
    ).toHaveText("Logged In Successfully");
    await page.getByRole("link", { name: "Log out" }).click();
    //   Test case 2: Negative username test
    await page.getByLabel("Username", { exact: true }).fill("incorrectuser");
    await page.getByLabel("Password", { exact: true }).fill("1234@wsert");
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(
      page.getByText("Your username is invalid!", { exact: true }).first(),
    ).toHaveText("Your username is invalid!");
    //   Test case 3: Negative password test
    await page.getByLabel("Username", { exact: true }).fill("student");
    await page.getByLabel("Password", { exact: true }).fill("qws@1223");
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(
      page.getByText("Your password is invalid!", { exact: true }).first(),
    ).toHaveText("Your password is invalid!");
    await page.waitForTimeout(5000);
    // await page.pause();
  });
});
