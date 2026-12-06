import { test, expect } from "@playwright/test";

test("Free Trial validation", async ({ page }) => {
  await page.goto("https://app.vwo.com/#/login");

  const [page1] = await Promise.all([
    page.waitForEvent("popup"),
    page
      .getByRole("link", {
        name: "Start a free trial",
      })
      .click(),
  ]);

  await page1.waitForLoadState();

  const email = page1.getByRole("textbox", {
    name: "Business Email*",
  });

  await email.fill("abb@gmail.com");

  await page1
    .getByRole("checkbox", {
      name: "Yes, I agree to receive",
    })
    .check();

  await page1
    .getByRole("checkbox", {
      name: "I agree to Wingify's Privacy",
    })
    .check();

  await page1
    .getByRole("button", {
      name: "Create a Free Trial Account",
    })
    .click();

  await expect(page1.locator("#free-trial-step1")).toContainText(
    "gmail.com doesn't look like a business domain. Please use your business email.",
  );

  await email.fill("asc");

  await page1
    .getByRole("button", {
      name: "Create a Free Trial Account",
    })
    .click();

  await expect(page1.locator("#free-trial-step1")).toContainText(
    "The email address you entered is incorrect.",
  );
});
