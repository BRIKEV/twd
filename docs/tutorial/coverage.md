---
title: "Lesson 6: Measure Code Coverage"
description: Collect code coverage from your TWD tests, find a case that nobody tested and write the test
---

# Lesson 6: Measure code coverage

At the end of this lesson you have a report of the lines that your tests run, and one new test for a case that was missing.

**Start from:** `06-coverage`

```bash
git checkout 06-coverage
npm install
```

## 1. Count the lines that run

Install the plugin that counts them, and `nyc`, which writes the report:

```bash
npm install --save-dev vite-plugin-istanbul nyc
```

Add the plugin at the end of the list in `vite.config.ts`:

```ts
import istanbul from 'vite-plugin-istanbul'

// ...
    removeMockServiceWorker(),
    // Counts which lines run. Only with CI=true, because it slows the app down.
    istanbul({
      include: 'src/**/*',
      exclude: ['src/twd-tests/**'],
      extension: ['.ts', '.tsx'],
      requireEnv: !process.env.CI,
    }),
```

Update the scripts in `package.json`:

```json
"test:ci": "CI=true twd-cli run",
"coverage": "nyc report --reporter=text",
"coverage:html": "nyc report --reporter=html"
```

And ignore the two folders that they create, in `.gitignore`:

```
.nyc_output
coverage
```

::: info On Windows
`CI=true` before a command does not work in the Windows terminals. Use WSL or Git Bash, or the [cross-env](https://www.npmjs.com/package/cross-env) package.
:::

## 2. Read the report

Close any dev server of the app that you have open, and run:

```bash
npm run test:ci
npm run coverage
```

```
---------------------|---------|----------|---------|---------|-------------------
File                 | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
---------------------|---------|----------|---------|---------|-------------------
All files            |   86.16 |    77.77 |   78.26 |    88.8 |
 src/orders          |   94.28 |    85.29 |   95.83 |   96.62 |
  new-order-page.tsx |    92.3 |       50 |     100 |    91.3 | 30-31
```

The full table has every file. Look at `new-order-page.tsx`: no test runs lines 30 and 31.

```tsx
    } catch {
      setFailed(true)
      setSaving(false)
    }
```

That is what happens when an order cannot be saved. If it breaks, somebody loses what they typed.

## 3. Write the missing test

```ts
// src/twd-tests/new-order.twd.test.ts
  it('keeps the form when the order cannot be saved', async () => {
    await twd.mockRequest('createOrder', {
      method: 'POST',
      url: '/api/orders',
      status: 500,
      response: { message: 'Something went wrong' },
    })
    await twd.visit('/orders/new')

    const customer = await screenDom.findByLabelText('Customer')
    await userEvent.type(customer, 'Ada Lovelace')
    await userEvent.click(await screenDom.findByRole('button', { name: 'Create order' }))

    twd.should(
      await screenDom.findByRole('alert'),
      'have.text',
      'We could not save the order. Try again.',
    )
    twd.should(customer, 'have.value', 'Ada Lovelace')
    twd.should(await screenDom.findByRole('button', { name: 'Create order' }), 'be.enabled')
  })
```

Run both commands again. The lines of `new-order-page.tsx` go from 91.3 to 100.

`npm run coverage:html` writes the same report in `coverage/index.html`, where you can click on a file and see each line.

::: tip Do not chase 100 %
Coverage tells you what no test touches. It does not tell you if a test checks the right thing. Use it to find gaps like this one.
:::

## Common mistakes

- **The report is empty.** `twd-cli` used a dev server that was already open, started without `CI=true`. Close it and run again.
- **There is no coverage with `--test`.** That is on purpose: a filtered run is only a part of the picture.

## Next

The account page has almost no coverage. [Lesson 9](./module-mocking) takes care of it. First, [lesson 7](./ci-integration) runs all this on every push.

Reference: [Coverage](/coverage).
