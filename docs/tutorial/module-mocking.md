---
title: "Lesson 9: Test Authentication by Mocking a Module"
description: Replace an authentication hook with Sinon to test a visitor, a member and an admin without a login provider
---

# Lesson 9: Test authentication by mocking a module

At the end of this lesson you test the account page as a visitor, as a member and as an admin, without logging in.

**Start from:** `09-module-mocking`

```bash
git checkout 09-module-mocking
npm install
npm run dev
```

## 1. The problem

Open the account page and press **Sign in**. The app sends you to the page of Acme, a pretend login provider that works like Auth0 or Clerk.

You do not want to test that page. It is on another domain, it needs real users, and it is not your code. What you want to test is what **your** page does with each kind of user.

The app gets the user from a hook, and there is no request to mock. So replace the hook.

## 2. Make the hook replaceable

```ts
// src/auth/use-auth.ts
import { useAcmeAuth } from './acme-auth'

const useAuth = () => useAcmeAuth()

// An object, so that the tests can replace useAuth. A named export cannot be replaced.
export default { useAuth }
```

The browser does not let anybody change what a module exports. It does let you change a property of an object, so the module exports an object with the hook inside.

Use it from the page:

```tsx
// src/auth/account-page.tsx
import auth from './use-auth'

export function AccountPage() {
  const { user, loginWithRedirect, logout } = auth.useAuth()
  // ...the rest stays the same
```

## 3. Replace it in the tests

[Sinon](https://sinonjs.org/) replaces functions and remembers how they were called:

```bash
npm install --save-dev sinon @types/sinon
```

```ts
// src/twd-tests/account.twd.test.ts
import Sinon from 'sinon'
import { expect, screenDom, twd, userEvent } from 'twd-js'
import { afterEach, beforeEach, describe, it } from 'twd-js/runner'

import type { AcmeUser } from '../auth/acme-auth'
import auth from '../auth/use-auth'

const admin: AcmeUser = { name: 'Ada', email: 'ada@example.com', role: 'admin' }
const member: AcmeUser = { name: 'Grace', email: 'grace@example.com', role: 'member' }

const signInAs = (user: AcmeUser | null) => {
  const session = { user, loginWithRedirect: Sinon.spy(), logout: Sinon.spy() }
  Sinon.stub(auth, 'useAuth').returns(session)
  return session
}

describe('Account', () => {
  beforeEach(() => {
    Sinon.restore()
    twd.clearRequestMockRules()
  })

  // The other test files need the real useAuth back.
  afterEach(() => {
    Sinon.restore()
  })

  it('sends a visitor to the login page', async () => {
    const session = signInAs(null)
    await twd.visit('/account')

    await userEvent.click(await screenDom.findByRole('button', { name: 'Sign in' }))
    expect(session.loginWithRedirect.calledOnce).to.equal(true)
  })

  it('shows the team section to an admin', async () => {
    signInAs(admin)
    await twd.visit('/account')

    twd.should(await screenDom.findByRole('heading', { name: 'Hello, Ada' }), 'be.visible')
    twd.should(await screenDom.findByRole('region', { name: 'Team' }), 'be.visible')
  })

  it('hides the team section from a member', async () => {
    signInAs(member)
    await twd.visit('/account')

    twd.should(await screenDom.findByRole('heading', { name: 'Hello, Grace' }), 'be.visible')
    expect(screenDom.queryByRole('region', { name: 'Team' })).to.equal(null)
  })

  it('signs out', async () => {
    const session = signInAs(member)
    await twd.visit('/account')

    await userEvent.click(await screenDom.findByRole('button', { name: 'Sign out' }))
    expect(session.logout.calledOnce).to.equal(true)
  })
})
```

- `Sinon.stub` makes `useAuth` return the session that the test wants.
- `Sinon.spy` is a function that does nothing except remember its calls. The test checks that the button calls it, and nobody leaves the page.

Run `shows the team section to an admin`. The page stays signed in as an admin, so you can look at it without an account:

![The account page as an admin sees it](/images/tutorial/account-admin.png)

## Common mistakes

- **The stub changes nothing.** The page still imports the hook by its name. It has to call `auth.useAuth()`.
- **"Attempted to wrap useAuth which is already wrapped".** The previous stub is still there. Call `Sinon.restore()` in `beforeEach`.

## Next

[Lesson 10](./component-mocking) replaces a whole component.

Reference: [Module Mocking](/module-mocking). Real examples with Auth0: [twd-auth0](https://github.com/BRIKEV/twd-auth0), with the session on the server, and [twd-auth0-pkce](https://github.com/BRIKEV/twd-auth0-pkce), with a hook like this one.
