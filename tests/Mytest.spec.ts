import { test, expect } from "@playwright/test";
/* 
fixtures- global variable or pre-code or pre-builtcode or pre-made code: page, browser
test("TC", async({page})=>{

step1
step2
step3

})

*/
test("verify title", async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com/");
  await expect(page).toHaveTitle("Demo Web Shop");
});
