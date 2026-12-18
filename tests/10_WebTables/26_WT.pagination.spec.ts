import { test, expect, Page, Locator } from "@playwright/test";

async function findRowByName(page: Page, name: string): Promise<Locator> {
  while (true) {
    // const next = page.getByRole("button", { name: "Next ", exact: true });
    const row = page.locator("#employees-table tr ").filter({ hasText: name });
    if (await row.count()) {
      break;
    }
    const next = page.getByTestId("next-page");
    if (await next.isDisabled()) {
      throw new Error("Row not found!");
    }
    await next.click();
  }
}
test("test1", async ({ page }) => {
  await page.goto(
    "https://app.thetestingacademy.com/playwright/tables/webtable",
  );
  let name: string = "Luca Greco";
  const row = await findRowByName(page, "Luca Greco");
  const email = await row.locator('td[data-col="email"]').innerText();
  const country = await row.locator('td[data-col="country"]').innerText();
  console.log(email, country);
});
test("test2", async ({ page }) => {
  await page.goto(
    "https://app.thetestingacademy.com/playwright/tables/webtable",
  );
  let name: string = "Shashikant";
  const row = await findRowByName(page, "Luca Greco");
  const email = await row.locator('td[data-col="email"]').innerText();
  const country = await row.locator('td[data-col="country"]').innerText();
  console.log(email, country);
});
