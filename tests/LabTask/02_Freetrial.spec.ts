import { test, expect } from "@playwright/test";
test("Verify the error message", async ({ page }) => {
  await page.goto("https://wingify.com/free-trial/");
  await page.locator("#free-trial-step1-email").fill("abbcd@gmail.com");
  await page
    .locator(
      "#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox",
    )
    .click();
  await page
    .locator("#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox")
    .click();
  // click the button
  await page.locator('button[data-qa="page-su-submit"]').first().click();
  // Verify the error message
  await expect(
    page.getByText(
      "gmail.com doesn't look like a business domain. Please use your business email.",
    ),
  ).toBeVisible();
  // Enter another invalid email

  await page.locator("#free-trial-step1-email").fill("abbcd");
  // Submit again to trigger validation

  await page.locator('button[data-qa="page-su-submit"]').first().click();
  // Verify new error

  await expect(
    page.getByText("The email address you entered is incorrect."),
  ).toBeVisible();
});
