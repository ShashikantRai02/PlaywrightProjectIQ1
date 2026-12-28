import { test, expect } from "@playwright/test";
test("Orange HRM", async ({ page }) => {
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  );
  await page.getByRole("textbox", { name: "Username" }).fill("Admin");
  await page.getByRole("textbox", { name: "Password" }).fill("admin123");
  await page.getByRole("button", { name: "Login" }).click();
  await page.getByRole("link", { name: "PIM" }).click();
  await page.getByRole("button", { name: "Add" }).click();
  await page.getByRole("textbox", { name: "First Name" }).fill("shashikant");
  await page.getByRole("textbox", { name: "Last Name" }).fill("Rai");
  await page.getByRole("button", { name: "Save" }).click();
  await page.getByRole("link", { name: "PIM" }).click();
  await page
    .getByRole("textbox", { name: "Type for hints..." })
    .first()
    .fill("shashi");
  await page.getByRole("button", { name: "Search" }).click();
  await page
    .locator(
      "div:nth-child(3) > .oxd-table-row > div:nth-child(9) > .oxd-table-cell-actions > button:nth-child(2)",
    )
    .click();
  await expect(page.getByText("Are you Sure?")).toHaveText("Are you Sure?");
  await page.pause();
});
