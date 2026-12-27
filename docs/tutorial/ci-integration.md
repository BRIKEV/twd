---
title: "Lesson 7: Run the Tests in GitHub Actions"
description: Run the linter, the build, the TWD tests and the coverage report on every pull request with GitHub Actions
---

# Lesson 7: Run the tests in GitHub Actions

At the end of this lesson every pull request runs the linter, the build and the tests, and keeps the report.

**Start from:** `07-ci`

## 1. Work on your own copy

GitHub Actions needs a repository of yours. [Fork the tutorial](https://github.com/BRIKEV/twd-tutorial/fork), and turn on the workflows in the **Actions** tab of your fork, because GitHub leaves them off.

Then add the fork as a remote and create two branches: one with the code of this lesson, and one for your change.

```bash
git remote add fork git@github.com:YOUR-USER/twd-tutorial.git
git switch -c ci-start 07-ci
git push fork ci-start
git switch -c add-ci
npm install
```

## 2. Write the workflow

```yaml
# .github/workflows/tests.yml
name: Tests

on:
  push:
    branches: [main]
  pull_request:

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v5

      - uses: actions/setup-node@v5
        with:
          node-version: 24
          cache: npm

      - name: Install dependencies
        run: npm ci

      # Seconds, before any browser starts. It includes the twd-lint rules.
      - name: Lint
        run: npm run lint

      - name: Build
        run: npm run build

      # Installs Chrome, starts the app, runs the tests and uploads the report.
      - name: Run TWD tests
        uses: BRIKEV/twd-cli/.github/actions/run@v1.16.0

      - name: Show the coverage
        run: npm run coverage
```

The `run` action reads the same `twd.config.json` as your terminal, so there is no server to start and nothing to wait for. GitHub sets `CI=true`, which turns the coverage on.

Use a version, like `@v1.16.0`, and not `@main`. That way the workflow only changes when you decide it.

## 3. Open the pull request

```bash
git add .github
git commit -m "Run the tests in GitHub Actions"
git push fork add-ci
```

Open the pull request **inside your fork**, from `add-ci` to `ci-start`. GitHub suggests the original repository as the base, so change it.

You should see the **Tests** check pass in about a minute. The [runs of the tutorial repository](https://github.com/BRIKEV/twd-tutorial/actions/workflows/tests.yml) show what it looks like.

## 4. See it fail

Break a test, push it, and open the failed run. There are two places to look:

- **The summary of the run** lists the tests that failed, with their errors.
- **The `twd-report` artifact** is the same report as in [lesson 3](./headless). Download it and open `index.html`.

Fix the test and push again.

## When a test only fails in CI

A CI machine is slower than yours, so it finds problems that you do not see. Try to repeat them on your computer:

```bash
npx twd-cli run --test "creates an order" --repeat 20 --cpu-throttle 4
```

That runs one test 20 times on a processor four times slower. [CI Troubleshooting](/ci-troubleshooting) has the usual causes and how to fix them.

## Common mistakes

- **`npm ci` fails.** `package-lock.json` is not up to date. Run `npm install` and commit it.
- **All the tests with mocks fail.** `public/mock-sw.js` is not in the repository. Commit it.

## Next

A green check says that the tests pass. [Lesson 8](./record-pr) shows the reviewer what they do.

Reference: [CI Execution](/ci-execution).
