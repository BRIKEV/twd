---
title: Memory Report
description: Use your TWD tests as a memory check. twd-cli --memory reports how much JS heap your app retains as the suite runs, and flags memory that keeps growing
---

# Memory Report

Apps that stay open for hours, like dashboards and back offices, can slowly fill
up with listeners, timers, subscriptions or caches that nobody cleans up. Nothing
fails, the page just gets slower until someone reloads it, usually in production.

Your tests already visit every screen of the app. With `--memory`, `twd-cli`
measures the app's memory while they do, so the same run also tells you whether
something is piling up.

```bash
npx twd-cli run --memory
```

Without the flag nothing changes: no extra work and no extra time.

## Reading the result

The summary at the end of the run gains a memory section:

```
  Memory: ✓ stable
    At start              10.1 MB
    Highest sampled       15.8 MB  (during "checkout > pay by card")
    At end (after GC)     12.9 MB  +2.8 MB
```

- **At start**: the app's memory right before the first test.
- **Highest sampled**: the highest value seen between tests, and the test that
  was running.
- **At end (after GC)**: what the app still holds once the tests are done and
  the garbage collector has run, and how much that is above the start.

Some growth is normal. The app loads the code of each screen the first time a
test visits it, and caches keep data on purpose. `stable` means that whatever
grew, it stopped growing.

## When memory keeps growing

`twd-cli` checks what the app still holds after every group of tests. When that
keeps going up instead of levelling off, the result changes:

```
  Memory: ⚠ retained memory growing
    At start              40.1 MB
    Highest sampled       96.0 MB  (during "orders > order detail > shows lines")
    At end (after GC)     88.4 MB  +48.3 MB

    Retained after each chunk of tests (after GC), the largest rise is marked:
      tests 1-10     44.3 MB
      ...
      tests 61-70    54.2 MB
      tests 71-80    68.4 MB  <- largest rise
      ...
      tests 201-209  88.4 MB
      (4 of 21 chunks shown; every chunk is in memory.json)
```

The marker tells you where to look:

- **`<- largest rise`**: one group of tests added far more than the rest. The
  problem is most likely in the screens those tests visit. Here, the order
  detail page.
- **`<- starts rising here`**, on the first group: memory grows by about the
  same amount after every group. The cause is something most tests go through,
  like a hook or a service every page uses.

"Retained memory growing" is a lead, not a verdict. A cache that is designed to
grow looks the same. The usual suspects are event listeners added on mount and
never removed, intervals that are never cleared, and subscriptions without an
unsubscribe.

The run's exit code does not change: a growing result is reported, it does not
fail the build.

## memory.json

The [run report](/ci-execution#run-report) folder gains a `memory.json` with
everything the console shows, plus every group of tests with their names and
the memory before and after each test. It is meant to be read by a script or
by an AI agent, which can match the marked group to the components those tests
render.

## Good to know

- `--memory` cannot be combined with `--repeat` or with
  [recording](/recording).
- With [sharding](/sharding), each shard reports its own memory, and `merge`
  does not combine them.
- With `--no-report` the summary still shows the memory section, but no
  `memory.json` is written.
- More tests give a clearer picture. With very few, the result says there are
  not enough groups to judge the trend.
