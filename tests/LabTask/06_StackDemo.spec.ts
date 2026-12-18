import { test, expect } from "@playwright/test";
test.use({
  screenshot: "on",
  video: "on",
  trace: "on",
});
test("stackdemo ", async ({ page }) => {
  await page.goto("https://bstackdemo.com/signin");
  await page.locator("#username").click();
  await page.getByText("demouser", { exact: true }).click();
  await page.locator("#password").click();
  await page.getByText("testingisfun99", { exact: true }).click();
  await page.getByRole("button", { name: "Log In" }).click();
  // await page.locator("#login-btn").click();
  await page.locator('[id="1"]').getByText("Add to cart").click();
  await page.getByText("Checkout").click();
  await page.getByRole("textbox", { name: "First Name" }).fill("riya");
  await page.getByRole("textbox", { name: "Last Name" }).fill("rai");
  await page
    .getByRole("textbox", { name: "Address" })
    .fill("222, usa ca 226002");
  await page.getByRole("textbox", { name: "State/Province" }).fill("UP");
  await page.getByRole("textbox", { name: "Postal Code" }).fill("226006");
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.locator("#confirmation-message")).toContainText(
    "Your Order has been successfully placed.",
  );
  // await page.pause();
});
