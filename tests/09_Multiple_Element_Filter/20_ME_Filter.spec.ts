import { test, expect } from "@playwright/test";
test("basic verify how to handle multiple elements", async ({ page }) => {
  await page.goto(
    "https://app.thetestingacademy.com/playwright/multiple_element_filter",
  );
  const links = page.locator("a.list-group-item");
  const forgotten = links.filter({ hasText: "Forgotten Password" });
  await forgotten.click();
  console.log(await forgotten.getAttribute("href"));
  const orderhistory = links.filter({ hasText: "Order History" });
  await orderhistory.click();
  console.log(await orderhistory.getAttribute("href"));
});
