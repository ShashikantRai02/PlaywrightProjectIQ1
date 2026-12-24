# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LabTask\10_LoginPractice.spec.ts >> Login test
- Location: tests\LabTask\10_LoginPractice.spec.ts:2:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: getByText('Your username is invalid!', { exact: true })
Expected: "Your username is invalid!"
Error: strict mode violation: getByText('Your username is invalid!', { exact: true }) resolved to 2 elements:
    1) <div id="error" class="show">Your username is invalid!</div> aka locator('#error')
    2) <b>Your username is invalid!</b> aka locator('b').filter({ hasText: 'Your username is invalid!' })

Call log:
  - Expect "toHaveText" getByText('Your username is invalid!', { exact: true }) with timeout 5000ms
  - waiting for getByText('Your username is invalid!', { exact: true })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - link "Press \"Enter\" to skip to content" [ref=e2] [cursor=pointer]:
    - /url: "#main-container"
  - generic [ref=e4]:
    - banner [ref=e5]:
      - generic [ref=e6]:
        - generic:
          - navigation
      - link [ref=e10] [cursor=pointer]:
        - /url: /
        - img "Practice Test Automation" [ref=e11]
      - navigation [ref=e16]:
        - navigation [ref=e17]:
          - list [ref=e18]:
            - listitem [ref=e19]:
              - link "Home" [ref=e20] [cursor=pointer]:
                - /url: /
            - listitem [ref=e21]:
              - link "Practice" [ref=e22] [cursor=pointer]:
                - /url: /practice/
            - listitem [ref=e23]:
              - link "Courses" [ref=e24] [cursor=pointer]:
                - /url: /courses/
            - listitem [ref=e25]:
              - link "AI Workshop" [ref=e26] [cursor=pointer]:
                - /url: /workshop
            - listitem [ref=e27]:
              - link "Blog" [ref=e28] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e29]:
              - link "Contact" [ref=e30] [cursor=pointer]:
                - /url: /contact/
    - main [ref=e31]:
      - generic [ref=e32]:
        - heading "Test login" [level=2] [ref=e33]
        - list [ref=e34]:
          - listitem [ref=e35]: This is a simple Login page. Students can use this page to practice writing simple positive and negative LogIn tests. Login functionality is something that most of the test automation engineers need to automate.
          - listitem [ref=e36]: "Use next credentials to execute Login: Username: student Password: Password123"
        - generic [ref=e37]:
          - generic [ref=e38]:
            - text: Username
            - textbox "Username" [ref=e39]
          - generic [ref=e40]:
            - text: Password
            - textbox "Password" [ref=e41]
          - button "Submit" [active] [ref=e42] [cursor=pointer]
        - generic [ref=e43]: Your username is invalid!
        - separator [ref=e44]
        - 'heading "Test case 1: Positive LogIn test" [level=5] [ref=e45]'
        - list [ref=e46]:
          - listitem [ref=e47]: Open page
          - listitem [ref=e48]: Type username student into Username field
          - listitem [ref=e49]: Type password Password123 into Password field
          - listitem [ref=e50]: Push Submit button
          - listitem [ref=e51]: Verify new page URL contains practicetestautomation.com/logged-in-successfully/
          - listitem [ref=e52]: Verify new page contains expected text ('Congratulations' or 'successfully logged in')
          - listitem [ref=e53]: Verify button Log out is displayed on the new page
        - separator [ref=e54]
        - 'heading "Test case 2: Negative username test" [level=5] [ref=e55]'
        - list [ref=e56]:
          - listitem [ref=e57]: Open page
          - listitem [ref=e58]: Type username incorrectUser into Username field
          - listitem [ref=e59]: Type password Password123 into Password field
          - listitem [ref=e60]: Push Submit button
          - listitem [ref=e61]: Verify error message is displayed
          - listitem [ref=e62]: Verify error message text is Your username is invalid!
        - separator [ref=e63]
        - 'heading "Test case 3: Negative password test" [level=5] [ref=e64]'
        - list [ref=e65]:
          - listitem [ref=e66]: Open page
          - listitem [ref=e67]: Type username student into Username field
          - listitem [ref=e68]: Type password incorrectPassword into Password field
          - listitem [ref=e69]: Push Submit button
          - listitem [ref=e70]: Verify error message is displayed
          - listitem [ref=e71]: Verify error message text is Your password is invalid!
    - contentinfo:
      - generic [ref=e73]:
        - text: © Copyright 2020
        - link "Practice Test Automation." [ref=e74] [cursor=pointer]:
          - /url: /
        - text: All rights reserved |
        - link "Privacy Policy" [ref=e75] [cursor=pointer]:
          - /url: /privacy-policy/
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | test("Login test", async ({ page }) => {
  3  |   await page.goto("https://practicetestautomation.com/practice-test-login/");
  4  |   /*  await page.getByLabel("Username", { exact: true }).fill("student");
  5  |   await page.getByLabel("Password", { exact: true }).fill("Password123");
  6  |   await page.getByRole("button", { name: "Submit" }).click();
  7  |   await expect(
  8  |     page.getByText("Logged In Successfully", { exact: true }),
  9  |   ).toHaveText("Logged In Successfully");
  10 |   await page.getByRole("link", { name: "Log out" }).click(); */
  11 |   //   Test case 2: Negative username test
  12 |   await page.getByLabel("Username", { exact: true }).fill("incorrectuser");
  13 |   await page.getByLabel("Password", { exact: true }).fill("1234@wsert");
  14 |   await page.getByRole("button", { name: "Submit" }).click();
  15 |   await expect(
  16 |     page.getByText("Your username is invalid!", { exact: true }),
> 17 |   ).toHaveText("Your username is invalid!");
     |     ^ Error: expect(locator).toHaveText(expected) failed
  18 |   await page.pause();
  19 | });
  20 | 
```