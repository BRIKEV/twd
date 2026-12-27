---
title: "Lesson 11: Find a Memory Leak"
description: Use your TWD tests to find a memory leak with the twd-cli memory report, fix it and check the result
---

# Lesson 11: Find a memory leak

At the end of this lesson you find a real leak in the app with the tests that you already have, and you fix it.

**Start from:** `11-memory`

```bash
git checkout 11-memory
npm install
```

## 1. Measure

An order manager stays open all day. If each visit to a page leaves something behind, the app gets slower until somebody reloads it, and no test fails.

`twd-cli` can measure the memory while the tests run. It looks at what is left after each group of tests, and it needs several groups to see a trend. This suite is small, so make the groups smaller:

```json
{
  "url": "http://localhost:5173",
  "webServer": { "command": "npm run dev" },
  "warmup": true,
  "chunkSize": 5
}
```

Add a script to `package.json` and run it:

```json
"test:memory": "twd-cli run --memory"
```

```bash
npm run test:memory
```

```
  Memory: ⚠ retained memory growing
    At start              30.6 MB
    Highest sampled       53.8 MB  (during "Orders list > shows every order")
    At end (after GC)     50.8 MB  +20.3 MB

    Retained after each chunk of tests (after GC), the largest rise is marked:
      tests 1-5    29.5 MB
      tests 6-10   30.7 MB
      tests 11-15  50.7 MB  <- largest rise
      tests 16-19  50.8 MB
```

Your numbers will be a little different.

## 2. Find it

All the tests pass, but the app keeps 20 MB that it does not need. Look at where the number goes up: between tests 11 and 15.

`.twd/report/memory.json` has the names of the tests in each group. In this one, three of the five are the tests of the **order page**, which no earlier test visits. So the question is: what does that page start, and never stop?

Besides the order and its notes, it draws a sales chart:

```tsx
// src/orders/sales-chart.tsx
    draw()
    window.addEventListener('resize', draw)
  }, [product])
```

The chart is drawn again when the window changes size. But when you leave the page, nobody removes the listener. The window keeps `draw`, and `draw` keeps five years of sales in memory. Each visit adds another copy.

## 3. Fix it

Return a function from the effect that removes the listener:

```tsx
    draw()
    window.addEventListener('resize', draw)
    return () => window.removeEventListener('resize', draw)
  }, [product])
```

Run `npm run test:memory` again:

```
  Memory: ✓ stable
    At start              30.5 MB
    Highest sampled       51.6 MB  (during "Orders list > shows every order")
    At end (after GC)     30.8 MB  +0.2 MB
```

The app still uses more memory for a moment, but now it gives it back.

## How much to trust it

The report is a clue, not a verdict. A cache that grows on purpose looks the same as a leak. That is why it never makes the run fail.

- **Read the numbers, not only the message.** With few groups, the text may say that memory rises from the start when it only went up in one group.
- **More tests give a clearer answer.** In a bigger suite, leave `chunkSize` with its default value, 10.

The usual causes are the ones to look for first: listeners, intervals and subscriptions that a component starts and never stops.

## Next

[Lesson 12](./ai) is the last one: an AI agent writes the tests, and you review them.

Reference: [Memory Report](/memory).
