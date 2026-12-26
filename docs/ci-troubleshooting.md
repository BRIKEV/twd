---
title: CI Troubleshooting
description: Fix TWD runs that pass locally and fail in CI. Cold dev servers, timeouts on the first visit to a screen, and tests that fail only sometimes
---

# CI Troubleshooting

A suite that passes on your machine and fails in CI is usually not a broken test. CI runners are several times slower than a laptop, and a dev server that starts cold there behaves differently. Find your symptom below.

| Symptom | Go to |
|---|---|
| `"npm run dev" exited with code 1 before http://localhost:5173 answered`, or `did not answer within 60000ms` | [The dev server does not start](#the-dev-server-does-not-start) |
| The first test of each screen times out, or passes only on a retry | [Warm up the lazy screens](#warm-up-the-lazy-screens) |
| `Navigation timeout of 30000 ms exceeded` | [The page load times out](#the-page-load-times-out) |
| `Page loaded but the TWD sidebar (#twd-sidebar-root) did not appear` | [The page load times out](#the-page-load-times-out) |
| A test fails some runs and passes others | [A test fails only sometimes](#a-test-fails-only-sometimes) |

## Start with the timings

Every run says where its time went:

```
--- Run complete ---
  Passed: 42 | Failed: 0 | Skipped: 0
  Duration: 41.7s
  App ready: 20.3s | Tests: 21.4s
```

`App ready` is the time until the TWD sidebar appeared, and `Tests` is the rest. A large `App ready` is a slow dev server, not slow tests.

Each test also has its own `durationMs` in [`run.json`](/ci-execution#run-json), and `index.html` shows it in the "All tests" list. Compare a local run with a CI run: the tests that slow down point at the cause.

## The dev server does not start

The run prints the last lines your server wrote. Start there.

- **`exited with code 1`:** run `webServer.command` yourself to see the full error.
- **`did not answer within 60000ms`:** check that `url` has the port your server uses. If the server is only slow, raise `webServer.timeout`.

## Warm up the lazy screens

**The pattern.** The first test to visit each screen times out or needs a retry, every other test takes a fraction of a second, and the suite always passes locally. A typical error is `Rule "..." was not executed within 3000ms`.

**The cause.** A dev server compiles a module the first time the browser asks for it. With lazy routes (`lazy(() => import('./orders'))`), the first test to visit a screen pays for compiling everything behind it. On a small runner that takes longer than the 3 seconds a test waits for its first request. Every Babel pass over your modules makes it worse: React Compiler is one, istanbul coverage is another.

**The fix.** Turn on `warmup` in `twd.config.json`:

```json
{
  "warmup": true
}
```

Before the tests, the run loads every lazy screen once, so the dev server compiles them then:

```
Warming up the lazy screens ...
Warm-up: 24 lazy entries in 2 rounds (18.5s)
Running 65 test(s)...

--- Run complete ---
  Passed: 65 | Failed: 0 | Skipped: 0
  Duration: 29.5s
  App ready: 0.9s | Warm-up: 18.5s | Tests: 10.1s
```

You do not list the screens. The `twd()` Vite plugin finds the dynamic `import()` calls in your code, so a route you add later is warmed up without a config change. That includes screens a route visit would not reach, such as a tab behind a feature flag.

What to expect:

- **The run takes longer in total.** Every lazy screen is compiled, not only the ones your tests visit. The tests themselves take less, and the time is reported on its own line.
- **Coverage does not change.** The page is reloaded after the warm-up, so the tests start from a clean page.
- **A warm-up never fails a run.** A screen that throws when it is loaded is named and skipped.
- **It needs Vite**, the `twd()` plugin, twd-js 1.15.0 or newer and twd-cli 1.14.0 or newer. Without them the run prints `Warm-up skipped` and carries on.

## The page load times out

Two different limits cover the start of a run, and the error says which one you hit.

- **`Navigation timeout of 30000 ms exceeded`:** the page itself did not finish loading. Raise `navigationTimeout`.
- **`Page loaded but the TWD sidebar (#twd-sidebar-root) did not appear`:** the page loaded, but the app and TWD were not ready in time. Raise `timeout`.

```json
{
  "navigationTimeout": 90000,
  "timeout": 30000
}
```

Both are limits, not waits: a page that loads in 2 seconds still takes 2 seconds. If the sidebar never appears locally either, TWD is not initialized: see [Getting Started](/getting-started).

## A test fails only sometimes

Two flags help you reproduce it. They are for debugging on your machine, not for a regular CI job.

`--repeat <n>` runs the selected tests n times in one browser and names the ones that did not pass every time. `--cpu-throttle <rate>` makes the browser's CPU that many times slower, so a race your laptop always wins gets a chance to lose. They work best together:

```bash
npx twd-cli run --repeat 10 --cpu-throttle 6 --test "checkout flow"
```

```
  Flaky (1):
    ~ Checkout > checkout flow (8/10 passed)
      Expected element [data-testid="total"] to have text "42.00"
```

Things to know:

- **Any failed round exits `1`.** A test that failed every round is listed under `Failed tests`, not `Flaky`.
- **Retries are off while repeating.** A test that passes on its second attempt is the flake you are looking for.
- **`--repeat` skips coverage, contract validation and layout snapshots**, and cannot be combined with `--shard`, `--record`, `--update-snapshots` or `--ci`.
- **Throttling slows only the browser**, not the dev server. It will not reproduce a cold-compile timeout; that is what [the warm-up](#warm-up-the-lazy-screens) is for.
- **A throttled run does not fail every time.** Repeat before you conclude a test is fixed.

To slow every run of a job, set `"cpuThrottle": 4` in `twd.config.json`.
