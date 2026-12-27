---
title: Tutorial
description: Learn TWD in 12 short lessons with a real app, from the first test to CI, pull request videos and AI agents
---

# Tutorial

In this tutorial you add TWD to a small order manager, one lesson at a time. At the end the app has tests that you run from the browser, in the terminal and in GitHub Actions, with coverage, a video of each new test in the pull request, and an AI agent that writes tests the same way you do.

![The order manager with the TWD sidebar open and a test that passed](/images/tutorial/mock-rules.png)

## Before you start

You need:

- Node.js 22.18 or later, and git.
- Basic React and TypeScript. The tests look almost the same in [other frameworks](/frameworks).

Clone the [tutorial repository](https://github.com/BRIKEV/twd-tutorial):

```bash
git clone https://github.com/BRIKEV/twd-tutorial.git
cd twd-tutorial
```

## How the lessons work

Each lesson starts from a git tag, and the next tag has the solution. You can follow them in order or jump to the one you need.

```bash
git checkout 02-first-test   # start lesson 2
npm install
```

- **Moving to the next lesson:** put your changes away first with `git stash --include-untracked`, then check out the next tag.
- **Comparing with the solution:** `git diff 02-first-test 03-headless` shows everything that lesson 2 changes.

## The lessons

| | Lesson | Tag |
|---|---|---|
| 1 | [Install TWD and meet the sidebar](./installation) | `01-install` |
| 2 | [Your first test: find, check and interact](./first-test) | `02-first-test` |
| 3 | [Run the tests in the terminal](./headless) | `03-headless` |
| 4 | [Mock the API](./api-mocking) | `04-api-mocking` |
| 5 | [Catch mistakes with the linter](./linting) | `05-linting` |
| 6 | [Measure code coverage](./coverage) | `06-coverage` |
| 7 | [Run the tests in GitHub Actions](./ci-integration) | `07-ci` |
| 8 | [Review a pull request with video](./record-pr) | `08-record-pr` |
| 9 | [Test authentication by mocking a module](./module-mocking) | `09-module-mocking` |
| 10 | [Replace a heavy component](./component-mocking) | `10-component-mocking` |
| 11 | [Find a memory leak](./memory) | `11-memory` |
| 12 | [Work with an AI agent](./ai) | `12-ai` |

Lessons 1 to 4 are the base. After them, take the rest in any order.

::: tip Here for the AI agent?
Go to [lesson 12](./ai). Come back to lessons 2 and 4 when you want to judge the tests it writes.
:::

## Getting help

- [Report an issue](https://github.com/BRIKEV/twd-tutorial/issues) if a lesson does not work.
- [Ask in the discussions](https://github.com/BRIKEV/twd/discussions) about TWD in your own project.

Start with [lesson 1](./installation).
