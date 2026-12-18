import { test, expect } from "@playwright/test";
test("verify dropdowns", async ({ page }) => {
  await page.goto(
    "https://app.thetestingacademy.com/playwright/tables/dropdowns",
  );
  await page.getByTestId("lang-trigger").click();

  await page.getByRole("option", { name: "JavaScript", exact: true }).click();

  await page.getByTestId("experience-trigger").click();
  await page.getByText("Senior (7+ years)", { exact: true }).click();

  await page.pause();
});
