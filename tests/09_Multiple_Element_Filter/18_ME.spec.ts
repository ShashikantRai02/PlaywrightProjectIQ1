import { expect, test } from "@playwright/test";
test("Basic verify how to handle multiple elements", async ({ page }) => {
  await page.goto(
    "https://app.thetestingacademy.com/playwright/multiple_element_filter",
  );

  const rightPanelLink: string[] = await page
    .locator("a.list-group-item")
    .allInnerTexts();
  console.log(rightPanelLink.length);
  for (const link of rightPanelLink) {
    console.log(link);
  }
  for (const linkText of rightPanelLink) {
    if (linkText === "Forgotten Password") {
      await page.getByText(linkText).first().click();
    }
  }
  const rightPanelLinks_all = await page.locator("a.list-group-item").all();
  for (const link of rightPanelLinks_all) {
    console.log(await link.getAttribute("href"));
  }

  // await page.pause();
});
