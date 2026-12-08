import { test, expect } from "@playwright/test";
test("test", async ({ page }) => {
  await page.goto("https://katalon-demo-cura.herokuapp.com/");
  await page.locator("#btn-make-appointment").click();

  await page.locator("#txt-username").fill("John Doe");
  await page.locator("#txt-password").fill("ThisIsNotAPassword");
  await page.locator("#btn-login").click();
  const makeappointment = await page
    .locator('//h2[text()="Make Appointment"]')
    .textContent();
  expect(makeappointment).toBe("Make Appointment");
//   await page.pause();
});
