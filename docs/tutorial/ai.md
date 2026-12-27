---
title: "Lesson 12: Work With an AI Agent"
description: Install the TWD skills, let an AI agent write and run a test, and review it with what you learned in the tutorial
---

# Lesson 12: Work with an AI agent

At the end of this lesson an AI agent has written tests for the app, run them and fixed them, and you know how to review them.

**Start from:** `12-ai`

```bash
git checkout 12-ai
npm install
```

## 1. Install the skills

The TWD skills teach an agent how to write and run these tests:

::: code-group

```bash [Claude Code]
claude plugin marketplace add BRIKEV/twd-ai
claude plugin install twd@twd-ai
```

```bash [Other agents]
# Cursor, Copilot, Windsurf, Codex and anything that reads Agent Skills
npx skills add BRIKEV/twd-ai
```

:::

## 2. Tell the agent about the project

Open the agent in the project and run the setup:

::: code-group

```plaintext [Claude Code]
/twd:twd-setup
```

```plaintext [Other agents]
/twd-setup
```

:::

It looks at the project, asks about what it cannot see, and writes `.agents/twd-patterns.md`. That file says how tests are written **here**: how to start the app, where the mocks are, how login works, which components are replaced. The agent reads it before it writes a test, and so can a new person in the team.

Compare yours with the one in the solution:

```bash
git show finished:.agents/twd-patterns.md
```

Yours will have other words. Check that the facts are right, and correct it by hand if they are not.

## 3. Ask for a test

The list has a status filter, and no test covers it. Start the app with `npm run dev` and ask:

```plaintext
Write tests for the status filter of the orders list
```

The agent writes the test, checks it with `twd-lint`, runs it with `twd-cli`, reads the error if it fails, and tries again until it passes. You can follow it from the sidebar of your browser, but you do not have to.

## 4. Review it

A test that passes is not always a good test. You now know what to look for:

- **It finds elements like a person would.** `findByRole` and `findByLabelText`, not CSS classes. ([Lesson 2](./first-test))
- **It mocks before it visits,** and it reuses `mockOrders` instead of copying the data. ([Lesson 4](./api-mocking))
- **It checks the request.** Choosing "Paid" has to ask the API for `status=paid`. A test that only looks at the table can pass with the filter broken.
- **It fails when it should.** Break the filter in `orders-page.tsx` and run the test. If it is still green, it checks nothing.

Two tests like these are in the solution:

```bash
git diff 12-ai finished -- src/twd-tests
```

## 5. The rest of the work

There is a third skill, `twd-ci-setup`. It writes the workflows that you wrote by hand in lessons [7](./ci-integration) and [8](./record-pr). In your own project, you can start there.

## Common mistakes

- **The agent does not use the skills.** Restart it after you install them.
- **It mocks something that does not exist.** Look at `.agents/twd-patterns.md` first. A wrong fact there appears in every test.

## You finished

The app has more than 20 tests that run in the browser, in the terminal and in GitHub. To do the same in your project:

- [Getting Started](/getting-started) to install TWD, or `twd-setup` to let the agent do it.
- [Framework guide](/frameworks) if you do not use React.
- [Writing Tests](/writing-tests) as the reference to keep open.

Did something not work, or was it hard to follow? [Tell us](https://github.com/BRIKEV/twd-tutorial/issues). It helps the next person.
