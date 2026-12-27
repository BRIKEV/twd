---
title: "Lesson 2: Your First Test"
description: Find elements with Testing Library queries, check them, type and click with userEvent, and read a failure in the TWD sidebar
---

# Lesson 2: Your first test

At the end of this lesson three tests check the orders list, its search and the total of a new order.

**Start from:** `02-first-test`

```bash
git checkout 02-first-test
npm install
npm run serve:dev
```

## 1. Find elements and check them

Replace the content of the test file:

```ts
// src/twd-tests/orders-list.twd.test.ts
import { expect, screenDom, twd } from 'twd-js'
import { describe, it } from 'twd-js/runner'

describe('Orders list', () => {
  it('shows every order', async () => {
    await twd.visit('/orders')

    twd.should(await screenDom.findByRole('heading', { name: 'Orders' }), 'be.visible')

    const ada = await screenDom.findByRole('row', { name: /Ada Lovelace/ })
    twd.should(ada, 'contain.text', '3 × Notebook')
    twd.should(ada, 'contain.text', '€36.00')

    const links = await screenDom.findAllByRole('link', { name: /^#/ })
    expect(links).to.have.length(4)
  })
})
```

**To find an element**, use the [Testing Library](/testing-library) queries of `screenDom`:

- `findByRole` finds it by what it is and its name: a heading, a button, a table row. Try this one first.
- `findByLabelText` finds a form field by its label.
- `findByText` finds any other text.

Always use the `findBy*` version, with `await`. It waits for the element to appear, and here the rows only appear once the API answers.

**To check something**, there are two tools:

- `twd.should` for elements on the page. Each check appears in the sidebar.
- `expect` for plain data, like how many links there are.

Run the test and read the steps:

![The test passed, with each query and assertion in the sidebar](/images/tutorial/assertions.png)

## 2. Use the page

Add a second test, and `userEvent` to the import from `twd-js`:

```ts
  it('searches by customer', async () => {
    await twd.visit('/orders')

    await userEvent.type(await screenDom.findByLabelText('Search orders'), 'grace')
    await userEvent.click(await screenDom.findByRole('button', { name: 'Search' }))

    await twd.waitFor(() => {
      expect(screenDom.queryByRole('row', { name: /Ada Lovelace/ })).to.equal(null)
    })
    twd.should(await screenDom.findByRole('row', { name: /Grace Hopper/ }), 'be.visible')
    await twd.url().should('contain.url', '/orders?q=grace')
  })
```

`userEvent` types and clicks like a person. To check that something is **not** there, use `queryBy*`, which returns `null` instead of failing. The row takes a moment to go away, so `twd.waitFor` repeats the check until it passes.

Set **Speed** to `Slow (300ms)` and run it again to see each key.

## 3. A form

The form for a new order shows a total that depends on two fields. Create a second file:

```ts
// src/twd-tests/new-order.twd.test.ts
import { screenDom, twd, userEvent } from 'twd-js'
import { describe, it } from 'twd-js/runner'

describe('New order', () => {
  it('updates the total when the product or the quantity changes', async () => {
    await twd.visit('/orders/new')
    twd.should(await screenDom.findByText('Total: €12.00'), 'be.visible')

    await userEvent.selectOptions(await screenDom.findByLabelText('Product'), 'Desk lamp')
    const quantity = await screenDom.findByLabelText('Quantity')
    await userEvent.clear(quantity)
    await userEvent.type(quantity, '2')

    twd.should(await screenDom.findByText('Total: €120.00'), 'be.visible')
  })
})
```

## 4. Make it fail

In `shows every order`, change `€36.00` to `€40.00` and run the test:

![The test failed, with the expected and the real text in the sidebar](/images/tutorial/failing-test.png)

The error says what it expected and what it found. The page stays as the test left it, so you can look at it or open the browser DevTools. Change the value back before you go on.

## Common mistakes

- **A missing `await`.** The test goes on before the step ends. The [linter](./linting) finds these for you.
- **`getBy*` right after a visit.** It does not wait, so it fails if the data is not there yet. Use `findBy*`.
- **`describe` or `it` from another library.** Your editor may import them from Vitest or `node:test`. They have to come from `twd-js/runner`.

If an element has no role, label or text to find it by, there is also [`twd.get`](/writing-tests#twd-native-selectors) with a CSS selector. Keep it as the last option.

## Next

These tests use the real sample API. If somebody creates an order, `shows every order` fails, because now there are five. [Lesson 4](./api-mocking) fixes that. First, [lesson 3](./headless) runs the tests without opening a browser.

Reference: [Writing Tests](/writing-tests), [Assertions](/api/assertions), [Testing Library](/testing-library).
