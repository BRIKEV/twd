---
title: "Lesson 1: Install TWD"
description: Add the TWD Vite plugin to an app, create a first test file and learn what the sidebar does
---

# Lesson 1: Install TWD and meet the sidebar

At the end of this lesson the app has the TWD sidebar next to it, with one test that you can run.

**Start from:** `01-install`

```bash
git checkout 01-install
npm install
npm run serve:dev
```

## 1. Look at the app

Open `http://localhost:5173`. It is the order manager of a stationery shop: a list with a search and a filter, a form to create orders, a page for each order with its invoice, and an account page.

![The order manager without TWD](/images/tutorial/order-manager.png)

`serve:dev` starts two things: the app, and a small API with sample data. The API keeps its data in memory, so if you change an order, restart the command to get the original data back.

## 2. Install the plugin

```bash
npm install --save-dev twd-js
```

Add `twd()` to the plugins:

```ts
// vite.config.ts
import react from '@vitejs/plugin-react'
import { twd } from 'twd-js/vite-plugin'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    react(),
    twd({
      testFilePattern: '/src/**/*.twd.test.{ts,tsx}',
      search: true,
      pace: true,
      // Turned on in the API mocking lesson.
      serviceWorker: false,
    }),
  ],
  // ...keep the server options as they are
})
```

- `testFilePattern` says which files are tests.
- `search` adds a box to filter the tests, and `pace` a selector to run them slowly.
- `serviceWorker: false` turns API mocking off until [lesson 4](./api-mocking).

The plugin only works with the dev server. A production build has no TWD code.

::: tip In your own project
The plugin is the same in Vue, Solid and any other Vite app. In a Vite+ project, see the [Vite+ tab in Getting Started](/getting-started#_1-add-the-vite-plugin). Without Vite, see the [framework guide](/frameworks#without-vite).
:::

## 3. Create a test file

```ts
// src/twd-tests/orders-list.twd.test.ts
import { twd } from 'twd-js'
import { describe, it } from 'twd-js/runner'

describe('Orders list', () => {
  it('opens the orders page', async () => {
    await twd.visit('/orders')
  })
})
```

`describe` and `it` come from `twd-js/runner`, and everything else from `twd-js`. `twd.visit` goes to a page of your app.

## 4. Meet the sidebar

Go back to the browser. The sidebar is on the left, with your test in the list:

![The TWD sidebar with one test](/images/tutorial/sidebar.png)

- **The play button** of a test runs that test. **Run All** runs all of them.
- **The counters** at the top show how many passed and failed.
- **Speed** slows a run down so that you can watch each step.
- **Filter tests** finds a test by its name.

Press the play button. The test turns green, and below it you see what it did: `visit("/orders")`.

::: info Saving does not run the test
When you save a test file, TWD reloads the list. You decide when to run a test.
:::

## Common mistakes

- **The sidebar does not appear.** Check that `twd()` is in `plugins`, and restart the dev server.
- **The test is not in the list.** The file name has to match `testFilePattern`. The default pattern only finds `.ts` files, which is why we wrote `{ts,tsx}`.

## Next

The test visits a page but checks nothing. In [lesson 2](./first-test) you find elements, check them and use the page like a person would.

Reference: [Getting Started](/getting-started), [plugin options](/frameworks#twd-plugin-options).
