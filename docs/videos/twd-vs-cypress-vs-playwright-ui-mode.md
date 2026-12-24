---
title: TWD vs Cypress vs Playwright, 209 tests in UI mode
description: TWD, Cypress and Playwright run the same 209 integration tests of a back-office app from their UI, side by side. TWD finishes in 1 min 03 s, Cypress in 2 min 21 s and Playwright in 2 min 57 s.
ogImage: /images/og-twd-vs-cypress-vs-playwright-ui-mode.png
ogImageAlt: TWD, Cypress and Playwright running the same tests side by side
video:
  src: /videos/twd-vs-playwright-cypress-ui-mode.mp4
  poster: /images/twd-vs-playwright-cypress-ui-mode-poster.jpg
  duration: 60
  uploaded: '2026-12-10T00:00:00+01:00'
---

# TWD vs Cypress vs Playwright, 209 tests in UI mode

<WatchVideo />

The same 209 integration tests of one app, run from the UI of each tool:

| Tool | Time |
| --- | --- |
| TWD | 1 min 03 s |
| Cypress | 2 min 21 s |
| Playwright | 2 min 57 s |

Cypress and Playwright start every test on a clean page, so they load the app 209 times. TWD loads it once and runs every test there. The price is that your tests have to reset their own state.

The [full comparison](/twd-vs-playwright-cypress-vitest) has the CI times, the method and the limits of each tool.
