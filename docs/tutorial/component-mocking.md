---
title: "Lesson 10: Replace a Heavy Component"
description: Replace a PDF viewer with a simple component in your TWD tests, and choose between the three kinds of mock
---

# Lesson 10: Replace a heavy component

At the end of this lesson you test the invoice page without waiting for a PDF viewer, including what happens when the PDF is broken.

**Start from:** `10-component-mocking`

```bash
git checkout 10-component-mocking
npm install
npm run dev
```

::: info React only
`MockedComponent` is a React component. In other frameworks, use the module mocking from [lesson 9](./module-mocking).
:::

## 1. The problem

Open `http://localhost:5173/orders/1/invoice`, the invoice of an order. The page draws a PDF with pdf.js, says how many pages it has, and offers a download if it cannot be shown.

The viewer draws on a canvas, so a test cannot read its text. And you do not want to create a broken PDF only to see the error message. The viewer is not what you want to test: your page is.

## 2. Mark the component

Wrap the viewer with `MockedComponent` and give it a name:

```tsx
// src/invoice/invoice-page.tsx
import { MockedComponent } from 'twd-js/ui'

// ...
        <MockedComponent name="PdfViewer">
          <PdfViewer url={INVOICE_URL} onLoad={setPages} onError={() => setBroken(true)} />
        </MockedComponent>
```

Without a mock, it renders the real viewer and nothing changes.

## 3. Replace it in the tests

The fake viewer gets the same props as the real one. It has two buttons, so the test decides when it loads and when it fails:

```tsx
// src/twd-tests/invoice.twd.test.tsx
import { screenDom, twd, userEvent } from 'twd-js'
import { beforeEach, describe, it } from 'twd-js/runner'

import type { PdfViewerProps } from '../invoice/pdf-viewer'

/** Replaces the pdf.js viewer with two buttons that call its callbacks. */
const FakePdfViewer = ({ url, onLoad, onError }: PdfViewerProps) => (
  <div>
    <p>Fake viewer for {url}</p>
    <button onClick={() => onLoad(12)}>Finish loading</button>
    <button onClick={() => onError()}>Fail</button>
  </div>
)

describe('Invoice', () => {
  beforeEach(() => {
    twd.clearComponentMocks()
  })

  it('shows how many pages the invoice has', async () => {
    twd.mockComponent('PdfViewer', FakePdfViewer)
    await twd.visit('/orders/1/invoice')

    twd.should(await screenDom.findByText('Fake viewer for /samples/invoice.pdf'), 'be.visible')
    await userEvent.click(await screenDom.findByRole('button', { name: 'Finish loading' }))
    twd.should(await screenDom.findByText('12 pages'), 'be.visible')
  })

  it('offers a download when the invoice cannot be shown', async () => {
    twd.mockComponent('PdfViewer', FakePdfViewer)
    await twd.visit('/orders/1/invoice')

    await userEvent.click(await screenDom.findByRole('button', { name: 'Fail' }))
    twd.should(await screenDom.findByText(/This invoice cannot be shown/), 'be.visible')
    twd.should(
      await screenDom.findByRole('link', { name: 'Download it' }),
      'have.attr',
      'href',
      '/samples/invoice.pdf',
    )
  })

  it('opens the real invoice', async () => {
    await twd.visit('/orders/1/invoice')

    twd.should(await screenDom.findByText('2 pages'), 'be.visible')
  })
})
```

The file ends in `.tsx` because it has JSX. The last test uses the real viewer: keep one like it, so that you know that the two pieces fit together.

![The invoice page with the fake viewer](/images/tutorial/invoice-mocked.png)

## 4. Load the page before the tests

The invoice page is lazy: the browser downloads it the first time that somebody visits it, and pdf.js is big. Tell `twd-cli` to load it before the tests start:

```json
{
  "url": "http://localhost:5173",
  "webServer": { "command": "npm run dev" },
  "warmup": true
}
```

Then run `npm run test:ci`.

## Which mock do I use?

| What you want to replace | Use | Lesson |
|---|---|---|
| A request to an API | `twd.mockRequest` | [4](./api-mocking) |
| A hook or a function | An object export and Sinon | [9](./module-mocking) |
| A component that is heavy or not yours | `twd.mockComponent` | 10 |

Start at the top. The less you replace, the more of your app the test checks.

## Common mistakes

- **The real component appears.** The name in `twd.mockComponent` is not the same as in `MockedComponent`, or the mock comes after the visit.
- **The fake stays in the next test.** Call `twd.clearComponentMocks()` in `beforeEach`.

## Next

[Lesson 11](./memory) uses these same tests to find a memory leak.

Reference: [Component Mocking](/component-mocking), [warm up the lazy screens](/ci-troubleshooting#warm-up-the-lazy-screens).
