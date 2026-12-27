---
title: "Lesson 4: Mock the API"
description: Mock requests with the TWD service worker, test the empty, error and loading states, and check what your app sends
---

# Lesson 4: Mock the API

At the end of this lesson the tests do not need the sample API. You decide what it answers, and you check what the app sends.

**Start from:** `04-api-mocking`

```bash
git checkout 04-api-mocking
npm install
```

This is the longest lesson. It has four parts: turn mocking on, write the first mock, test other scenarios, and check the calls.

## 1. Turn mocking on

TWD answers the requests of your app from a [service worker](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API), a script that sits between the page and the network. Copy it to the public folder:

```bash
npx twd-js init public
```

It creates `public/mock-sw.js`. Commit that file, and run the command again when you update `twd-js`.

In `vite.config.ts`, delete `serviceWorker: false` and add two things:

```ts
import { removeMockServiceWorker, twd } from 'twd-js/vite-plugin'

// ...
  plugins: [
    react(),
    twd({
      testFilePattern: '/src/**/*.twd.test.{ts,tsx}',
      search: true,
      pace: true,
      mockRules: true,
    }),
    removeMockServiceWorker(),
  ],
```

- `mockRules` adds a button to the sidebar that shows which mocks were used.
- `removeMockServiceWorker()` keeps `mock-sw.js` out of the [production build](/production-builds).

From now on the tests do not need the sample API, so start the app without it. That way, a request that you forgot to mock fails instead of finding real data. Change the command in `twd.config.json`:

```json
{
  "url": "http://localhost:5173",
  "webServer": { "command": "npm run dev" }
}
```

If you have `serve:dev` open, stop it and run `npm run dev`.

## 2. The first mock

Several tests need the same orders, so put them in one file, with a helper to mock each request:

```ts
// src/twd-tests/mocks/orders.ts
import { twd } from 'twd-js'

import type { Note, Order } from '../../orders/types'

export const adaOrder: Order = {
  id: 1,
  customer: 'Ada Lovelace',
  product: 'Notebook',
  quantity: 3,
  unitPrice: 12,
  status: 'pending',
}

export const graceOrder: Order = {
  id: 2,
  customer: 'Grace Hopper',
  product: 'Fountain pen',
  quantity: 1,
  unitPrice: 45,
  status: 'paid',
}

export const giftNote: Note = { id: 1, orderId: 1, text: 'Customer asked for a gift receipt.' }

export const mockOrders = (orders: Order[]) =>
  twd.mockRequest('getOrders', { method: 'GET', url: '/api/orders', response: orders })

export const mockOrder = (order: Order) =>
  twd.mockRequest('getOrder', { method: 'GET', url: `/api/orders/${order.id}`, response: order })

export const mockNotes = (orderId: number, notes: Note[]) =>
  twd.mockRequest('getNotes', {
    method: 'GET',
    url: `/api/orders/${orderId}/notes`,
    response: notes,
  })
```

The first argument of `twd.mockRequest` is an **alias**, a name for this mock. Using the types of the app means that TypeScript tells you when the data is out of date.

Now use it in the list tests. Clear the mocks before each test, and mock **before** you visit:

```ts
// src/twd-tests/orders-list.twd.test.ts
import { expect, screenDom, twd, userEvent } from 'twd-js'
import { beforeEach, describe, it } from 'twd-js/runner'

import { adaOrder, graceOrder, mockOrders } from './mocks/orders'

describe('Orders list', () => {
  beforeEach(() => {
    twd.clearRequestMockRules()
  })

  it('shows every order', async () => {
    await mockOrders([adaOrder, graceOrder])
    await twd.visit('/orders')
    // ...the same checks, but now there are 2 links instead of 4
  })
})
```

**Try the wrong order.** Move `mockOrders` below `twd.visit` and run the test in the terminal:

```
× Orders list > shows every order
  mock rules  0/1 triggered — getOrders never requested
  Unable to find role="row" and name `/Ada Lovelace/`
```

The page asked for the orders before the mock existed. In the sidebar, the same clue is in the **Rules** button. Put the lines back in order.

### Change an answer in the middle of a test

The search test needs two answers: the full list, and then the result of the search. Mock again with the same alias, and the new mock replaces the old one:

```ts
  it('searches by customer', async () => {
    await mockOrders([adaOrder, graceOrder])
    await twd.visit('/orders')
    await screenDom.findByRole('row', { name: /Ada Lovelace/ })

    // The same alias replaces the first mock, so only the search URL is answered now.
    await twd.mockRequest('getOrders', {
      method: 'GET',
      url: '/api/orders?q=grace',
      response: [graceOrder],
    })
    await userEvent.type(await screenDom.findByLabelText('Search orders'), 'grace')
    await userEvent.click(await screenDom.findByRole('button', { name: 'Search' }))
    await twd.waitForRequest('getOrders')
    // ...the same checks as before
  })
```

With a different alias this test fails: when two mocks match a request, the first one wins.

## 3. Test the scenarios that are hard to see

With a real API, it takes work to see an empty list, a failure or a slow answer. With a mock, each one is a few lines:

```ts
  it('says when there are no orders', async () => {
    await mockOrders([])
    await twd.visit('/orders')

    twd.should(await screenDom.findByText('No orders found.'), 'be.visible')
  })

  it('shows an error when the API fails', async () => {
    await twd.mockRequest('getOrders', {
      method: 'GET',
      url: '/api/orders',
      status: 500,
      response: { message: 'Something went wrong' },
    })
    await twd.visit('/orders')

    twd.should(
      await screenDom.findByRole('alert'),
      'have.text',
      'We could not load the orders. Try again later.',
    )
  })

  it('shows a loading message while the API answers', async () => {
    await twd.mockRequest('getOrders', {
      method: 'GET',
      url: '/api/orders',
      response: [adaOrder],
      delay: 500,
    })
    await twd.visit('/orders')

    twd.should(await screenDom.findByText('Loading orders…'), 'be.visible')
    twd.should(await screenDom.findByRole('row', { name: /Ada Lovelace/ }), 'be.visible')
  })
```

After you run one from the sidebar, the page stays in that state. It is a quick way to work on the design of an error message:

![The orders page with an error, next to the test that produced it](/images/tutorial/orders-error.png)

## 4. Check what the app sends

A form can show the right message and still send the wrong data. In `new-order.twd.test.ts`, add the same `beforeEach`, import `expect` from `twd-js` and the mocks from `./mocks/orders`, and add this test:

```ts
  it('creates an order and shows it in the list', async () => {
    await twd.mockRequest('createOrder', {
      method: 'POST',
      url: '/api/orders',
      status: 201,
      response: adaOrder,
    })
    // The list as the API returns it once the order exists.
    await mockOrders([adaOrder, graceOrder])
    await twd.visit('/orders/new')

    await userEvent.type(await screenDom.findByLabelText('Customer'), 'Ada Lovelace')
    const quantity = await screenDom.findByLabelText('Quantity')
    await userEvent.clear(quantity)
    await userEvent.type(quantity, '3')
    await userEvent.click(await screenDom.findByRole('button', { name: 'Create order' }))

    const rule = await twd.waitForRequest('createOrder')
    expect(rule.request).to.deep.equal({
      customer: 'Ada Lovelace',
      product: 'Notebook',
      quantity: 3,
      unitPrice: 12,
      status: 'pending',
    })
    twd.should(await screenDom.findByRole('row', { name: /Ada Lovelace/ }), 'be.visible')
    await twd.url().should('contain.url', '/orders')
  })
```

`waitForRequest` waits for the call and returns it. `rule.request` is the body that the app sent, already parsed.

To check **how many times** the app called the API, use `getRequestCount`. This test makes sure that a double click creates one order:

```ts
  it('sends the order once when the button is clicked twice', async () => {
    await twd.mockRequest('createOrder', {
      method: 'POST',
      url: '/api/orders',
      status: 201,
      response: adaOrder,
      delay: 200,
    })
    await mockOrders([adaOrder])
    await twd.visit('/orders/new')

    await userEvent.type(await screenDom.findByLabelText('Customer'), 'Ada Lovelace')
    await userEvent.dblClick(await screenDom.findByRole('button', { name: 'Create order' }))
    await screenDom.findByRole('heading', { name: 'Orders' })

    await twd.waitFor(() => {
      expect(twd.getRequestCount('createOrder')).to.equal(1)
    })
  })
```

Open the sidebar and look at the **Rules** button. It says how many mocks were used, and a click prints them in the browser console:

![The Rules button says that 2 of 2 mocks were used](/images/tutorial/mock-rules.png)

## Practice: the order page

The page of an order puts everything together. Create `src/twd-tests/order.twd.test.ts` with three tests:

1. **It shows the order and its notes.** The page makes two requests, so wait for both with `await twd.waitForRequests(['getOrder', 'getNotes'])`.
2. **It marks the order as paid.** After the change the page loads the order again, so mock the paid order **before** you click.
3. **It asks before cancelling.** The dialog is rendered in `<body>`, outside the app. `screenDom` only looks inside the app, so find it with `screenDomGlobal`.

Compare your version with the solution:

```bash
git show 05-linting:src/twd-tests/order.twd.test.ts
```

## Good practices

- **Name the alias after what it does:** `getOrders`, `createOrder`.
- **Keep the data in one file** and make it look real.
- **Run the tests without the API,** like we do here, so that nothing depends on it by accident.
- **If your API has an OpenAPI file,** TWD can check that your mocks match it. See [Contract Testing](/contract-testing).

## Common mistakes

- **The mock comes after the visit.** The page already made the request.
- **`rule.request.body` is undefined.** `rule.request` already is the body.
- **No mock works.** `public/mock-sw.js` is missing, or it is from an older version. Run `npx twd-js init public` again.

## Next

You have 11 tests. [Lesson 5](./linting) catches the mistakes above before you run anything.

Reference: [API Mocking](/api-mocking).
