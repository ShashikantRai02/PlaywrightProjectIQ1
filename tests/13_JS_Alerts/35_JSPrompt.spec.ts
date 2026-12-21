import { test, expect } from "@playwright/test";
test("JS Prompt", async ({ page }) => {
  await page.goto(
    "https://the-internet.herokuapp.com/javascript_alerts#content",
  );
    // Register for the dialog listner

  page.once("dialog", async (dialog) => {
    console.log(dialog.type());
    console.log(dialog.message());
    // Enter text and click on OK
    await dialog.accept("shashikant");
  });
  //   Trigger the alert
  await page.getByText("Click for JS Prompt", { exact: true }).click();
  //   Verify the result
  await expect(
    page.getByText("You entered: shashikant", { exact: true }),
  ).toHaveText("You entered: shashikant");
});
