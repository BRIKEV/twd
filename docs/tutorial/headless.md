---
title: "Lesson 3: Run the Tests in the Terminal"
description: Run your TWD tests headlessly with twd-cli, filter them and read the run report
---

# Lesson 3: Run the tests in the terminal

At the end of this lesson one command starts the app, runs every test in a browser that you do not see, and writes a report.

**Start from:** `03-headless`

```bash
git checkout 03-headless
npm install
```

## 1. Install twd-cli

```bash
npm install --save-dev twd-cli
```

Create `twd.config.json` in the root of the project, with the URL of the app and the command that starts it:

```json
{
  "url": "http://localhost:5173",
  "webServer": { "command": "npm run serve:dev" }
}
```

Add a script to `package.json`:

```json
"test:ci": "twd-cli run"
```

Every run writes its report in `.twd/`, so add that folder to `.gitignore`:

```
.twd
```

## 2. Run the tests

```bash
npm run test:ci
```

```
Starting "npm run serve:dev" ...
Started "npm run serve:dev" (ready in 3.6s)
Navigating to http://localhost:5173 ...
Running 3 test(s)...

--- Run complete ---
  Passed: 3 | Failed: 0 | Skipped: 0

  Report: .twd/report/index.html
```

These are the same tests that you ran from the sidebar. If the app is already open at that URL, `twd-cli` uses it and leaves it running. If not, it starts it and stops it at the end.

::: tip Chrome is missing?
Some npm versions do not run the script that downloads the browser. Install it once with `npx puppeteer browsers install chrome`.
:::

## 3. Run only some tests

```bash
npx twd-cli run --test "searches by customer"   # by name
npx twd-cli run --test "New order"              # everything in a describe
npx twd-cli run --changed-since main            # what your branch added or changed
```

`--changed-since` is for your own projects. In this repository `main` already has all the lessons.

## 4. Read the report

Break a test again, like in lesson 2, and run it. The terminal shows the error, and `.twd/report/index.html` shows it in a page that you can share:

![The run report with a failed test and its error](/images/tutorial/report.png)

`run.json`, in the same folder, has the same information for scripts and [AI agents](./ai). `twd-cli` tries a failed test again before it gives up, so a test that needed several attempts says so in the report.

## Common mistakes

- **The port is taken.** Vite normally moves to another port, and `twd-cli` would wait at the wrong one. This app has `strictPort: true` in `vite.config.ts`, so Vite fails with a clear error instead. Do the same in your project.
- **`No tests matched filter(s)`.** `--test` looks for the text in `"describe name > test name"`. Check the spelling.

## Next

The tests still need the sample API. In [lesson 4](./api-mocking) they stop needing it.

Reference: [CI Execution](/ci-execution), [run report](/ci-execution#run-report).
