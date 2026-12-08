import { test, expect, Locator } from "@playwright/test";
test("Page pause test", async ({ page }) => {
  await page.goto("https://app.vwo.com/#/login");
  //   CSS selector ->id->#value
  let userInput: Locator = page.locator("#login-username");
  let multipleemailinput: string[] = [
    "qas@gmail.com",
    "wqs@gmail.com",
    "uuid@gmail.com",
  ];
  multipleemailinput.forEach(function () {
    userInput.fill("multipleemailinput");
  });
  /*  for (let i = 0; i < multipleemailinput.length; i++) {
    await userInput.fill("multipleemailinput");
  } */
  /*   for (let kit of multipleemailinput) {
    await userInput.fill(kit);
  } */
  //await userInput.fill("dsc@gmail.com");
  // page.pause command > playwright inspector window open
  // in playwright inspector window  or pop-up easy to use check the visibility of locator and etc
  // Find the real time Locator also
  await page.pause();
});
