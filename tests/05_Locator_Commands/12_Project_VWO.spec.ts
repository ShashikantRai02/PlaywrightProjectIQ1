// Task 1- https://app.wingify.com, enter username,password, click submit.
// Capture the error message and verify.
import { test, expect, Locator } from "@playwright/test";
test("Verify the error message in the wingify", async ({ page }) => {
  await page.goto("https://app.wingify.com/#/login");
  // CSS Selector -> id -> #value
  let userInput: Locator = page.locator("#login-username");
  await userInput.fill("shashi@gmail.com");
  let passwordInput: Locator = page.locator("#login-password");
  await passwordInput.fill("123@edi");
  let signInInput: Locator = page.locator("#js-login-btn");
  await signInInput.click();
  await page.waitForTimeout(3000);
  // For Error message forinvalid user credentials
  let error_element: Locator = page.locator("#js-notification-box-msg");
  let error_msg_text = await error_element.innerText();
  console.log(error_msg_text);
  //   await page.waitForTimeout(3000)
  // Assertion verify
  expect(error_element).toContainText(
    "Your email, password, IP address or location did not match",
  );
});
