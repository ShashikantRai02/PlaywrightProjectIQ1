import { test, expect } from "@playwright/test";
test("JS confirm", async ({ page }) => {
  await page.goto(
    "https://the-internet.herokuapp.com/javascript_alerts#content",
  );
  // Register for the dialog listner
  page.once("dialog", async (dialog) => {
    console.log(dialog.type());
    console.log(dialog.message());
    //await dialog.accept();
     await dialog.dismiss();
  });
  //   Trigger the alert
  await page.getByText("Click for JS Confirm", { exact: true }).click();
  //    Verify the result
  /* await expect(page.getByText("You clicked: Ok", { exact: true })).toHaveText(
    "You clicked: Ok",
  ); */
  await expect(
    page.getByText("You clicked: Cancel", { exact: true }),
  ).toHaveText("You clicked: Cancel");
});
