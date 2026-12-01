---
outline: deep
---

# Project Setup

Now that AI is generating a big portion of our frontend code, speed is no longer the main bottleneck.

**Confidence is.**

We've seen this before: when teams wanted to move fast, the real enabler wasn't "more code" — it was **having a solid testing strategy** that allowed safe refactoring and iteration.

That hasn't changed. If anything, it's **more important now**.

> Test what you own. Mock what you don't.

With this mindset, **TWD (Test While Developing)** lets you create **deterministic UI tests**, where you fully control the environment, simulate any scenario, and avoid flaky behavior.

## The Problem: AI Doesn't Know Your Project

AI can write tests... but not *your* tests.

It doesn't know:

- How your project is structured
- What should be mocked
- How your auth works
- What "good tests" look like in your codebase

So even if it generates tests, they often:

- Don't follow your patterns
- Mock the wrong things
- Miss important flows

## The Solution: TWD + Skills

To solve this, we introduced the [TWD skills](https://github.com/BRIKEV/twd-ai): a Claude Code plugin that also installs in Cursor, Codex, Copilot and any other agent that reads Agent Skills.

These skills give the AI:

- **Context** about your project
- **Rules** to follow
- **Patterns** to reuse

So instead of generic tests, you get tests that actually fit your codebase.

## `twd-setup` — The Most Important First Step

Everything starts here:

::: code-group

```plaintext [Claude Code]
/twd:twd-setup
```

```plaintext [Other agents]
/twd-setup
```

:::

This is an interactive setup that analyzes your project and creates a project-specific testing configuration file:

```
.agents/twd-patterns.md
```

This file becomes the **source of truth** for how tests should be written in your project.

## What It Does

- Detects your framework, Vite config, entry points, CSS setup
- Asks about:
  - Auth & permissions
  - API structure
  - Third-party dependencies
  - State management
- Generates a project-specific testing config
- Installs `twd-js` and `twd-cli` as dev dependencies and wires the `twd()` Vite plugin
- Writes a two-key `twd.config.json` (your app URL, coverage off) and a `test:ci` script
- Adds `.twd/` to `.gitignore`: every `twd-cli` run writes its [run report](/ci-execution#run-report) there
- On a project that already has TWD, installs only what is missing and leaves your existing wiring alone

Nothing else to install: the agent runs tests headlessly with `twd-cli`, so there is no
browser tab to keep open.

## How It Looks in Practice

You just run `twd-setup` and the agent starts understanding your project:

![TWD Setup - First questions](/images/tutorial/twd-setup-first-question.png)

It will ask the right questions to understand how your app works and detect your frontend configuration — what should be mocked, how auth behaves, where your services live:

![TWD Setup - Second questions](/images/tutorial/twd-setup-second-question.png)

Then it reviews your answers before generating the config:

![TWD Setup - Review answers](/images/tutorial/twd-setup-review-answers.png)

Once completed, it generates your config file `.agents/twd-patterns.md`:

![TWD Setup - Generated patterns file](/images/tutorial/twd-setup-twd-pattern.png)

It also installs TWD and creates a default test file to verify everything works:

![TWD Setup - Installation](/images/tutorial/twd-setup-installation.png)

![TWD Setup - Default test file](/images/tutorial/twd-setup-default-test.png)

![TWD Setup - Default test executed successfully](/images/tutorial/twd-setup-default-test-executed.png)

This is **critical** — every future test the AI writes uses this config as context.

And when it's done, it guides you to the next step:

![TWD Setup - Complete](/images/tutorial/twd-setup-completed.png)

## Why This Matters

Without this step, AI-generated tests are:

- Generic
- Inconsistent
- Sometimes useless

With `twd-setup`, tests become **aligned with your architecture**.

## What's Next

Now that your project is configured, it's time to write your first tests with the AI agent.

<div style="text-align: right; margin-top: 2rem;">

[Writing Tests →](./writing-tests)

</div>
