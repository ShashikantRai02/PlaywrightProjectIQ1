import { Browser } from "@playwright/test";
import { test, expect } from "@playwright/test";
test("TC with the Full HD", async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    locale: "fr-FR",
    timezoneId: "Europe/Paris",
    geolocation: { latitude: 48.8566, longitude: 2.3544 },
  });
  const page = await context.newPage();
  await page.goto("https://app.vwo.com/#login");
  await context.close();
});
test("mobile context", async ({ browser }) => {
  const iphone = {
    viewport: { width: 375, height: 666 },
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X)",
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  };
  const context = await browser.newContext(iphone);
  const page = await context.newPage();
  await page.goto("https://app.vwo.com/#login");
  await context.close();
});
