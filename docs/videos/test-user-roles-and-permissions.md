---
title: Test user roles and permissions in a React app
description: TWD tests sign in as Support and as Finance to check what each role can open, then submit a refund that the server rejects.
ogImage: /images/og-test-user-roles-and-permissions.png
ogImageAlt: The TWD sidebar next to a back-office app, after a role test
video:
  src: /videos/twd-roles-and-refund.mp4
  poster: /images/twd-roles-and-refund-poster.jpg
  duration: 18
  uploaded: '2026-12-24T00:00:00+01:00'
---

# Test user roles and permissions in a React app

<WatchVideo />

Three tests played from the TWD sidebar:

1. A Support user opens the invoices page and sees "You don't have access to this page".
2. A Finance user opens an order and has no buttons to change it.
3. The server rejects a refund, and the form keeps what the user typed.

To change the role, each test mocks the response that says who the user is. The app's own route guards do the rest, so the test covers them too.

```ts
it('should not open a page outside the areas of the role', async () => {
  await signInAs(users.support)
  await mockInvoices([])

  await twd.visit('/invoices')

  twd.should(
    await screenDom.findByRole('heading', { name: "You don't have access to this page" }),
    'be.visible',
  )
  twd.should(await screenDom.findByText(/Your role \(Support\) cannot open it/), 'be.visible')
  expect(twd.getRequestCount('getInvoices')).to.equal(0)
})
```

The app is [twd-backoffice-example](https://github.com/BRIKEV/twd-backoffice-example), and you can run it yourself.

## Related

- [API mocking](/api-mocking)
