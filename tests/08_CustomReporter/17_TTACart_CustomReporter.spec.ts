import { expect, test } from "@playwright/test";
test.use({
  screenshot: "on", // attach a PNG for every test, pass or fail
  video: "on", //record a .webm for every test
  trace: "on", // attach a trace.zip for every test
});
test("TTA Cart locked_out_user @epic", async ({ page }) => {
  await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
  await test.step("step 1 -  enter username", async () => {
    await page
      .getByPlaceholder("Username", { exact: true })
      .fill("locked_out_user");
  });
  await page.getByPlaceholder("Password", { exact: true }).fill("tta_secretss");
  await page.getByRole("button", { name: "Login" }).click();
  const errorMessage = await page.getByRole("alert").textContent();
  console.log(errorMessage);
  expect(errorMessage).toEqual(
    "Epic sadface: Username and password do not match any user in this service",
  );
  // await page.pause();
});
