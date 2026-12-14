# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LabTask\06_StackDemo.spec.ts >> stackdemo
- Location: tests\LabTask\06_StackDemo.spec.ts:2:1

# Error details

```
Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e6]:
    - img "BrowserStack" [ref=e8]
    - generic [ref=e9]:
      - generic [ref=e10]:
        - generic [ref=e11]: option demouser focused, 0 of 1. 5 results available. Use Up and Down to choose options, press Enter to select the currently focused option, press Escape to exit the menu, press Tab to select the option and exit the menu.
        - generic [ref=e14]:
          - generic [ref=e15]: Select Username
          - textbox [active] [ref=e18]
        - generic [ref=e26]:
          - generic [ref=e28]:
            - generic [ref=e29]: Accepted usernames are
            - generic [ref=e30]: "5"
          - generic [ref=e31]:
            - generic [ref=e32]: demouser
            - generic [ref=e33]: image_not_loading_user
            - generic [ref=e34]: existing_orders_user
            - generic [ref=e35]: fav_user
            - generic [ref=e36]: locked_user
      - generic [ref=e39]:
        - generic [ref=e40]: Select Password
        - textbox [ref=e43]
      - button "Log In" [ref=e49] [cursor=pointer]
  - alert [ref=e50]
```