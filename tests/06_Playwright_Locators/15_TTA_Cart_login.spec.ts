import { test, expect } from "@playwright/test";
test("TTA Cart locked_out_user", async ({ page }) => {
  await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
  await page
    .getByPlaceholder("Username", { exact: true })
    .fill("locked_out_user");
  await page.getByPlaceholder("Password", { exact: true }).fill("tta123");
  await page.getByRole("button", { name: "Login", exact: true }).click();
  let error_msg = page.getByText(
    "Epic sadface: Username and password do not match any user in this service",
  );
  await page.waitForTimeout(6000);
  await expect(error_msg).toBeVisible();

  await page.getByPlaceholder("Password", { exact: true }).fill("tta_secret");
  let errormessage = await page.getByRole("alert").textContent();
  console.log(errormessage);

  //   await page.pause();
});
