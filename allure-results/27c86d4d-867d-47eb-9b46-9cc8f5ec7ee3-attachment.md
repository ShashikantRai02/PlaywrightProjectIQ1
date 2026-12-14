# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 07_Session_Storage\16_TestWingifyDashboard.spec.ts >> go directly to dashboard — Test1
- Location: tests\07_Session_Storage\16_TestWingifyDashboard.spec.ts:6:1

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /dashboard/
Received string:  "https://app.wingify.com/#/login"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    12 × locator resolved to <html lang="en" id="atomic" class="no-js" data-abt-theme="true">…</html>
       - unexpected value "https://app.wingify.com/#/login"

```

```yaml
- main "Application main content":
  - img "Wingify"
  - paragraph: Sign in to Wingify platform
  - list:
    - listitem:
      - text: Email address
      - textbox "Email address":
        - /placeholder: Enter email ID
        - text: kasbpj80728@aiaur.com
    - listitem:
      - text: Password
      - textbox "Password":
        - /placeholder: Enter password
      - button "Toggle password visibility":
        - img
    - listitem:
      - button "Forgot Password?"
    - listitem:
      - text: Remember me
      - img
    - listitem:
      - button "Sign in"
    - listitem:
      - heading "Or" [level=6]
    - listitem:
      - button "Sign in with Google":
        - img
        - text: Sign in with Google
    - listitem:
      - button "Sign in using SSO":
        - img
        - text: Sign in using SSO
    - listitem:
      - button "Sign in with Passkey":
        - img
        - text: Sign in with Passkey
    - listitem:
      - text: Don't have an account?
      - link "Start a free trial":
        - /url: https://wingify.com/free-trial/?utm_medium=website&utm_source=login-page&utm_campaign=mof_eg_loginpage
    - listitem:
      - text: By continuing, you agree to Wingify's
      - link "Privacy policy":
        - /url: https://wingify.com/privacy-policy/?utm_medium=app&utm_source=login-page&utm_campaign=legal_privacy_login
      - text: "&"
      - link "Terms":
        - /url: https://wingify.com/terms/?utm_medium=website&utm_source=login-page&utm_campaign=legal_terms_login
      - text: .
  - paragraph: Agentic Experience Optimization Platform
  - heading "Make every digital experience relevant" [level=1]
  - img "Wingify-logo"
- img:
  - text: "'"
  - img
- img
- img
- img
- img
- img
- img
- img
- img
- img
- img
- img
- img
- img
- img
- img
- img
- img
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | test.use({
  3  |   storageState: "./user-session.json",
  4  |   screenshot: "only-on-failure",
  5  | });
  6  | test("go directly to dashboard — Test1", async ({ page }) => {
  7  |   await page.goto(
  8  |     "https://app.wingify.com/#/dashboard/get-started?accountId=1315884",
  9  |   );
> 10 |   await expect(page).toHaveURL(/dashboard/);
     |                      ^ Error: expect(page).toHaveURL(expected) failed
  11 |   console.log("Dashboard loaded- no login needed ✅");
  12 |   await page.waitForTimeout(3000);
  13 |   // await page.pause();
  14 | });
  15 | /* test("go directly to dashboard — Test2", async ({ page }) => {
  16 |   await page.goto(
  17 |     "https://app.wingify.com/#/dashboard/get-started?accountId=1315884",
  18 |   );
  19 |   await expect(page).toHaveURL(/dashboard/);
  20 |   console.log("Dashboard loaded- no login needed ✅");
  21 |   await page.waitForTimeout(3000);
  22 | 
  23 |   // await page.pause();
  24 | });
  25 | test("go directly to dashboard — Test3", async ({ page }) => {
  26 |   await page.goto(
  27 |     "https://app.wingify.com/#/dashboard/get-started?accountId=1315884",
  28 |   );
  29 |   await expect(page).toHaveURL(/dashboard/);
  30 |   console.log("Dashboard loaded- no login needed ✅");
  31 |   await page.waitForTimeout(3000);
  32 | 
  33 |   // await page.pause();
  34 | }); */
  35 | 
```