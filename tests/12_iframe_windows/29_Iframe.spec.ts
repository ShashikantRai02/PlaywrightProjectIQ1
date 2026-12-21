import { test, expect, FrameLocator, Locator } from "@playwright/test";
test("Verify advance custom drop-downs", async ({ page }) => {
  await page.goto("https://app.thetestingacademy.com/playwright/frames/");
  let vehicleFrame: FrameLocator = page.frameLocator("#frame-one");
  await vehicleFrame.locator("#RESULT_TextField-1").fill("Audi");
  await vehicleFrame.locator("#RESULT_TextField-2").fill("shashikant rai");
  await vehicleFrame.locator("#RESULT_TextField-3").fill("KA51HY7885");
  await vehicleFrame.locator("#RESULT_RadioButton-1").selectOption("Sedan");
  await vehicleFrame.locator("#RESULT_TextField-4").fill("2024");
  await vehicleFrame.locator("#RESULT_TextArea-1").fill("Super car");
  await vehicleFrame.getByText("Submit registration", { exact: true }).click();
  let output = await vehicleFrame.locator("#vehicle-output").innerText();
  console.log(output);
  await page.pause();
});
