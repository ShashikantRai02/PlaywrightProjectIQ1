import { test, expect } from "@playwright/test";
test("Task 2 webt able", async ({ page }) => {
  await page.goto(
    "https://app.thetestingacademy.com/playwright/tables/webtable",
  );
  await page.getByTestId("page-2").click();

  const namecell = page.getByRole("cell", { name: "Luca Greco" });

  const rolecell = page
    .getByTestId("emp-row-12")
    .getByRole("cell", { name: "SDET" });
  const emailcell = page.getByRole("cell", { name: "luca@tta.dev" });
  //   Assert values
  await expect(namecell).toHaveText("Luca Greco");
  await expect(rolecell).toHaveText("SDET");
  await expect(emailcell).toHaveText("luca@tta.dev");
  //   Read and print the text values
  console.log("NAME:", await namecell.innerText());
  console.log("ROLE:", await rolecell.innerText());
  console.log("EMAIL:", await emailcell.innerText());
  await page.waitForTimeout(3000);
  //await page.pause();
});
