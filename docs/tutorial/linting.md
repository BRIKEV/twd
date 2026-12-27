---
title: "Lesson 5: Catch Mistakes With the Linter"
description: Find missing awaits, wrong imports and forgotten it.only in your TWD tests with twd-lint
---

# Lesson 5: Catch mistakes with the linter

At the end of this lesson your editor marks the usual mistakes in a test while you write it.

**Start from:** `05-linting`

```bash
git checkout 05-linting
npm install
```

## 1. Write a bad test

This test has all the mistakes that `twd-lint` knows. Create it:

```ts
// src/twd-tests/bad.twd.test.ts
import { twd } from 'twd-js'
import { describe, expect, it } from 'vitest'

describe('Bad test', () => {
  it.only('creates an order', async () => {
    twd.visit('/orders/new')
    const rule = await twd.waitForRequest('createOrder')
    expect(rule.request.body.customer).to.equal('Ada Lovelace')
  })
})
```

## 2. Run the linter

```bash
npx twd-lint
```

It needs no setup and no browser. It finds six problems, shortened here:

```
  2:10  error  `describe` comes from "twd-js/runner" in TWD tests, not "vitest"
  2:20  error  `expect` comes from "twd-js" in TWD tests, not "vitest"
  2:28  error  `it` comes from "twd-js/runner" in TWD tests, not "vitest"
  5:6   error  .only silences every other test, locally and in CI
  6:5   error  `twd.visit()` returns a promise. Add `await`
  8:25  error  `rule.request` already is the parsed request body

✖ 6 problems (6 errors, 0 warnings)
```

Let it fix what it can:

```bash
npx twd-lint --fix
```

It corrects the imports and adds the `await`. Two problems are left for you, because only you know what you meant: the `it.only` and the `.body`. Delete the file when you finish.

## 3. Add it to ESLint

The app already uses ESLint, so add the rules there:

```bash
npm install --save-dev twd-lint
```

```js
// eslint.config.js
import twd from 'twd-lint'

export default defineConfig([
  // ...keep the rest as it is
  // Only applies to *.twd.test.* files.
  twd.configs.recommended,
])
```

`npm run lint` now checks the tests too, and an editor with the ESLint extension underlines the mistakes as you type.

::: tip In your own project
With Vite+, the same rules run in Oxlint. See [Add it to Vite+](/linting#add-it-to-vite-oxlint). With any other linter, keep using `npx twd-lint`.
:::

## Common mistakes

- **`npx twd-lint` finds no files.** It looks for `*.twd.test.*` from the folder where you run it.

## Next

[Lesson 6](./coverage) shows which parts of the app the tests never reach.

Reference: [Linting](/linting).
