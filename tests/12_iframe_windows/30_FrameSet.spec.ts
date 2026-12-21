import { test, expect, FrameLocator, Locator } from "@playwright/test";
test("Multi frameset", async ({ page }) => {
  await page.goto(
    "https://app.thetestingacademy.com/playwright/frames/multi-frames",
  );
  let mainFrame: FrameLocator = page.frameLocator('[name="main"]');
  const headerText = await mainFrame.locator("h2").innerText();
  console.log(headerText);
  const allFrames: Locator[] = await page.locator("//frame").all();
  console.log("total numbers of frames:", allFrames.length);
  for (const frame of allFrames) {
    console.log(
      await frame.getAttribute("name"),
      ":",
      await frame.getAttribute("src"),
    );
  }
  let sideFrame: FrameLocator = page.frameLocator('[name="side"]');
  await sideFrame.getByTestId("side-link-overview").click();
});
