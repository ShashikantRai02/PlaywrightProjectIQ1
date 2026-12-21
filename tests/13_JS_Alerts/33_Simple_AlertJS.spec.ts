import { test, expect } from "@playwright/test";
test("Handle JS Alert", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
  // Register for the dialog listner
  page.once("dialog", async (dialog) => {
    console.log(dialog.type());
    console.log(dialog.message());
    await dialog.accept();
  });
  // Trigger the alert
  await page.getByText("Click for JS Alert", { exact: true }).click();
  // Verify the result
  await expect(
    page.getByText("You successfully clicked an alert", { exact: true }),
  ).toHaveText("You successfully clicked an alert");
});
