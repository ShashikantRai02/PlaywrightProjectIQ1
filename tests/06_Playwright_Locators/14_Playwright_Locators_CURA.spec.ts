import { expect, test } from "@playwright/test";
test("test", async ({ page }) => {
  await page.goto("https://katalon-demo-cura.herokuapp.com/");
  await page
    .getByRole("link", { name: "Make Appointment", exact: true })
    .click();
  await page.getByLabel("Username").fill("John Doe");
  await page.getByLabel("Password").fill("ThisIsNotAPassword");
  await page.getByRole("button", { name: "Login", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Make Appointment", exact: true }),
  ).toBeVisible();
  //   await page.pause();
});
