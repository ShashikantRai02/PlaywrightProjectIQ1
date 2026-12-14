import { test, expect } from "@playwright/test";
test("Verify the error message in the wingify login", async ({ page }) => {
  await page.goto("https://app.wingify.com/#/login");
  let username = page.getByRole("textbox", { name: "Email address" });
  await username.fill("shashi@gmail.com");
  let password = page.getByRole("textbox", { name: "Password" });
  await password.fill("abc123");
  await page.locator(".checkbox-radio-button").first().click();
  let signbutton = page.getByRole("button", { name: "Sign in", exact: true });
  await signbutton.click();
  await expect(
    page.getByText(
      "Your email, password, IP address or location did not match",
      { exact: true },
    ),
  ).toBeVisible();
  //   await page.pause();
});
