---
title: TWD vs Playwright vs Cypress vs Vitest - Integration Testing Benchmark
description: The same 209 integration tests on one React app, ported one to one to TWD, Playwright, Cypress and Vitest with the API mocked and no retries. CI times, coverage, setup and the run from each tool's UI.
ogImage: /twd-vs-playwright-cypress-vitest-og.png
ogImageAlt: '209 integration tests in CI, median time of the test step: Vitest 44 s, TWD 57 s, Cypress 4 min 49 s, Playwright 6 min 11 s'
---

# TWD vs Playwright vs Cypress vs Vitest

**The same 209 integration tests of one back-office app, ported one to one to TWD, Playwright,
Cypress and Vitest, with the API mocked and no retries.** TWD runs every case in a real browser you
can watch, like Playwright and Cypress, in the time range of Vitest rather than theirs: about a
minute in CI against 5 to 6 minutes. Vitest is the fastest, and the only one that never opens a
browser.

Every line of it is public: the app, the four suites, the CI workflows and the raw numbers live in
[BRIKEV/twd-backoffice-example](https://github.com/BRIKEV/twd-backoffice-example).

## What was compared

The app is a back office for a small commerce business: orders, customers, invoices, payments,
refunds, documents, products, suppliers, shipments, warehouses and a ticket board. React, React
Router, shadcn/ui and axios on Vite, built the way most teams would build it.

The comparison is about **integration tests**: every screen and every case of the app, one test per
case, with the API mocked inside the test. It is not an end-to-end comparison. A few flows against
a real backend are where Playwright and Cypress shine, and nobody should replace them there.

The same rules for every tool:

- **The same 209 cases** in 28 files, ported one to one, with the same fixture data.
- **Each tool's own mocking**: `twd.mockRequest`, Playwright's `page.route`, Cypress's
  `cy.intercept` and MSW for Vitest. No json-server, no backend.
- **No retries**: a test passes on its first attempt or it fails.
- **Defaults first**: Playwright keeps its `npm init playwright` template, Cypress and Vitest keep
  their defaults. Whatever extra work a tool needed is written down below.
- **Cases that could not be ported are marked as such**, without faking layout or other workarounds.

## Results in CI

![CI test step for the 209 tests, median of every run: Vitest 44 s, TWD 57 s, Cypress 4 min 49 s, Playwright 6 min 11 s](/images/integration-benchmark-ci-times.svg)

| Tool | Runs in | Tests | CI: test step | CI: whole job | Coverage (lines) |
| --- | --- | ---: | ---: | ---: | ---: |
| Vitest | jsdom, no browser | 204 of 209 | 44 s | 1 min 07 s | 94.5 % |
| TWD | Chrome | 209 | 57 s | 1 min 24 s | 97.9 % |
| Cypress | Chrome | 209 | 4 min 49 s | 5 min 23 s | 97.7 % |
| Playwright | Chrome | 209 | 6 min 11 s | 7 min 51 s | 97.7 % |

GitHub Actions `ubuntu-latest` (4 cores), coverage on for every tool. Each time is the median of
every run since the suites were complete: 8 runs of TWD, Playwright and Cypress and 4 of Vitest,
every one of them green and without a single flaky test. The whole job includes install, browser
download, lint and the coverage report.

Locally, on an Apple M4 with 10 cores and without coverage, the order holds with wider gaps for
Vitest: 8 s for Vitest, 51 s for TWD, 1 min 45 s for Cypress and 1.9 min for Playwright with its 5
local workers.

## Running the suite from each tool's UI

The numbers above are headless runs. Day to day, many people run the suite from the tool's own UI,
so each one was recorded running all 209 tests from it, on the same laptop and the same day:

<div class="comparison-video">
  <video controls preload="none" playsinline muted width="1280" height="720" poster="/images/twd-vs-playwright-cypress-ui-mode-poster.jpg" aria-label="TWD, Cypress and Playwright running the same 209 tests from their UI, side by side. The video plays at 2x until TWD finishes at 1 min 03 s, then at 10x; the clocks show the real time of each run." style="width: 100%; height: auto; border-radius: 8px;"><source src="/videos/twd-vs-playwright-cypress-ui-mode.mp4" type="video/mp4"></video>
</div>

| Tool | UI | Time |
| --- | --- | ---: |
| TWD | sidebar, Run All | 1 min 03 s |
| Cypress | `cypress open`, All Specs | 2 min 21 s |
| Playwright | UI mode (`--ui`) | 2 min 57 s |

The video plays at 2× until TWD finishes, then at 10×; the clocks show the real time of each run.
This is one recorded run per tool, not a median, so read it as indicative. A first set, recorded
two nights earlier with the laptop more loaded, gave 1 min 07 s for TWD, 4 min 58 s for Cypress
and 7 min 31 s for Playwright: TWD barely moved between the two, the others did. Vitest's UI lists
results but renders no app, so it has no row here.

## Where each tool sits

![Where each tool sits: TWD runs in a real browser in about a minute; Vitest runs in jsdom in about the same time; Cypress and Playwright run in a real browser in five to six minutes](/images/integration-benchmark-where-each-tool-sits.svg)

The numbers split into two groups, and one design decision on each side explains them.

**Playwright and Cypress start every test from a clean page.** Each of the 209 tests loads the
app, boots it and signs in again. That is exactly right for end-to-end tests: no test can leak state
into the next one. Across 209 integration tests, it also means 209 app loads.

**Vitest is the fastest because jsdom paints nothing.** No layout, no canvas, nothing to load, and
the test files run in parallel on every core. The price is that 5 of the 209 cases cannot run at
all: four drag and drop cases, because every element measures 0 × 0 in jsdom, and the PDF viewer,
which needs a canvas and a worker.

**TWD sits in the middle.** Every case runs in a real Chrome against the real app, as in Playwright
and Cypress, and you can open the sidebar and watch or replay any test. It stays in Vitest's time
range because the tests run inside the app that is already loaded: the app boots once and each test
only renders what it needs. The same design is why TWD tests take care of their own state, which
TWD's helpers make routine: `twd.visit`, `twd.clearRequestMockRules()` and
`twd.clearComponentMocks()` in a `beforeEach`.

## What each tool needed beyond its defaults

**TWD** needed nothing beyond its own setup: [coverage](/coverage), [Testing Library
queries](/testing-library), waiting for a request by name, [component mocking](/component-mocking)
and [module mocking](/module-mocking) are part of `twd-js` and `twd-cli`.

**Playwright** needed a coverage fixture (it has no istanbul coverage built in), generated PDF and
Excel files served through `page.route` instead of mocked components, step by step `page.mouse`
moves for drag and drop, and request recording with `expect.poll` to wait for a request by name.

**Cypress** needed `@testing-library/cypress` for role queries, `start-server-and-test` to start
the app, the official code coverage plugin, a different click for a few Radix selects, and
`.trigger()` with real coordinates for drag and drop.

**Vitest** needed a helper to render the whole app in a memory router, jsdom polyfills for
`matchMedia`, pointer capture, `scrollIntoView` and `ResizeObserver`, and waits for toasts that start
at opacity 0. It also did something the browser tools could not: `vi.mock` and `vi.spyOn` replace
modules natively, as TWD does.

None of that is exotic: it is each tool's own way of doing things. It adds up across a whole app.

## Which one to use

- **TWD** for covering the app case by case with its API mocked, in a real browser, while you
  develop. Your unit tests can live there too: a test for a pure function or a reducer needs no
  browser, but it runs fine in one, next to the rest, and TWD replaces modules with Sinon rather than
  `vi.mock` (see [Module Mocking](/module-mocking)). One runner and one sidebar for the whole
  frontend. See [Where TWD fits](/testing-trophy).
- **Vitest** for code that never runs in a browser, such as Node scripts and server code, or for a
  suite already built around `vi.mock`.
- **Playwright or Cypress** for a small suite of critical flows end to end, against a real backend
  and across browsers, where their isolation and debugging tools are hard to beat.

## Limits of this study

- **One app.** Heavier pages or more network could move the numbers.
- **A handful of runs.** Eight CI runs per browser tool and four of Vitest, with medians and ranges
  published in the repo. The UI runs are one recording each.
- **The suite was written for TWD first** and then ported. The ports follow each tool's documented
  practices and are in the repo to review. A pull request that makes any suite faster or more
  idiomatic is welcome.
- **Playwright can shard** the suite across several CI machines to cut its wall time, at the cost
  of more runner minutes.

The full study, with every footnote, the production build runs and the install and CI setup of each
tool, is in the [repo's README](https://github.com/BRIKEV/twd-backoffice-example#comparison).

<LandingCrossLinks
  :links="[
    { href: '/getting-started', title: 'Getting started', blurb: 'Add TWD to your app and write the first test.' },
    { href: '/testing-trophy', title: 'Where TWD fits', blurb: 'TWD on the testing trophy, next to unit and end-to-end tests.' },
    { href: '/ci-execution', title: 'CI execution', blurb: 'Run the same tests headlessly with twd-cli.' },
  ]"
/>
