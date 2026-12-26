---
title: Assertions
description: Reference for all TWD assertion methods — text, attribute, state, and URL checks
---

# Assertions

Complete reference for all TWD assertion methods to verify element states, content, and behavior.

There are two ways to assert, and most tests use both:

- **`twd.should(element, ...)`** for elements. Each one shows in the sidebar log.
- **`expect(...)`** from Chai for everything else: request payloads, counts, lengths. It only shows in the sidebar when it fails.

```ts
import { twd, expect, screenDom } from "twd-js";

const rows = await screenDom.findAllByRole("listitem");
expect(rows).to.have.length(3);
twd.should(rows[0], "contain.text", "Order 1042");
```

Put `not.` before any assertion name to negate it.

## Text Content Assertions

### have.text

Verifies that an element's text content matches exactly.

#### Syntax

```ts
twd.should(element, "have.text", expectedText: string): void
```

#### Examples

```ts
const heading = await screenDom.findByRole("heading", { level: 1 });
twd.should(heading, "have.text", "Welcome to TWD"); // Case sensitive
```

#### Negation

```ts
const status = await screenDom.findByRole("status");
twd.should(status, "not.have.text", "Error occurred");
```

---

### contain.text

Verifies that an element's text content contains a substring.

#### Syntax

```ts
twd.should(element, "contain.text", substring: string): void
```

#### Examples

```ts
const alert = await screenDom.findByRole("alert");
twd.should(alert, "contain.text", "required"); // Matches "Email is required"
```

#### Negation

```ts
const status = await screenDom.findByRole("status");
twd.should(status, "not.contain.text", "error");
```

---

### be.empty

Verifies that an element has no text content. For form fields, check the value with [`have.value`](#have-value) instead.

#### Syntax

```ts
twd.should(element, "be.empty"): void
```

#### Examples

```ts
const notes = await screenDom.findByTestId("notes");
twd.should(notes, "be.empty");
```

#### Negation

```ts
const summary = await screenDom.findByTestId("order-summary");
twd.should(summary, "not.be.empty");
```

---

## Attribute Assertions

### have.attr

Verifies that an element has an attribute with a specific value. The value is needed: for a boolean attribute it is an empty string.

#### Syntax

```ts
twd.should(element, "have.attr", attributeName: string, expectedValue: string): void
```

#### Examples

```ts
const email = await screenDom.findByLabelText("Email");
twd.should(email, "have.attr", "type", "email");
twd.should(email, "have.attr", "placeholder", "Enter your email");

const docs = await screenDom.findByRole("link", { name: "Documentation" });
twd.should(docs, "have.attr", "target", "_blank");
```

#### Negation

```ts
const home = await screenDom.findByRole("link", { name: "Home" });
twd.should(home, "not.have.attr", "target", "_blank");
```

---

### have.value

Verifies the value of an input, textarea or select.

#### Syntax

```ts
twd.should(element, "have.value", expectedValue: string): void
```

#### Examples

```ts
const user = userEvent.setup();
const search = await screenDom.findByLabelText("Search");
twd.should(search, "have.value", "");

await user.type(search, "laptop");
twd.should(search, "have.value", "laptop");
```

#### Negation

```ts
const password = await screenDom.findByLabelText("Password");
twd.should(password, "not.have.value", "");
```

---

### have.class

Verifies that an element has a specific CSS class. Prefer what the user sees, such as a role, a text or a state, when it says the same.

#### Syntax

```ts
twd.should(element, "have.class", className: string): void
```

#### Examples

```ts
const save = await screenDom.findByRole("button", { name: "Save" });
twd.should(save, "have.class", "btn-primary");
```

#### Negation

```ts
const cancel = await screenDom.findByRole("button", { name: "Cancel" });
twd.should(cancel, "not.have.class", "btn-primary");
```

---

## Element State Assertions

### be.disabled

Verifies that a form element is disabled.

#### Syntax

```ts
twd.should(element, "be.disabled"): void
```

#### Examples

```ts
const submit = await screenDom.findByRole("button", { name: "Submit" });
twd.should(submit, "be.disabled");
```

#### Negation

```ts
const save = await screenDom.findByRole("button", { name: "Save" });
twd.should(save, "not.be.disabled");
```

---

### be.enabled

Verifies that a form element is enabled (not disabled).

#### Syntax

```ts
twd.should(element, "be.enabled"): void
```

#### Examples

```ts
const save = await screenDom.findByRole("button", { name: "Save" });
twd.should(save, "be.enabled");
```

#### Negation

```ts
const submit = await screenDom.findByRole("button", { name: "Submit" });
twd.should(submit, "not.be.enabled");
```

---

### be.required

Verifies that a field is required via the native `required` property or `aria-required="true"`.

#### Syntax

```ts
twd.should(element, "be.required"): void
```

#### Examples

```ts
const email = await screenDom.findByLabelText("Email");
twd.should(email, "be.required");
```

#### Negation

```ts
const nickname = await screenDom.findByLabelText("Nickname");
twd.should(nickname, "not.be.required");
```

---

### be.checked

Verifies that a checkbox or radio button is checked.

#### Syntax

```ts
twd.should(element, "be.checked"): void
```

#### Examples

```ts
const user = userEvent.setup();
const terms = await screenDom.findByRole("checkbox", { name: "Accept terms" });
await user.click(terms);
twd.should(terms, "be.checked");
```

#### Negation

```ts
const newsletter = await screenDom.findByRole("checkbox", { name: "Newsletter" });
twd.should(newsletter, "not.be.checked");
```

---

### be.selected

Verifies that an option element is selected.

#### Syntax

```ts
twd.should(element, "be.selected"): void
```

#### Examples

```ts
const user = userEvent.setup();
await user.selectOptions(await screenDom.findByLabelText("Country"), "CA");

const canada = await screenDom.findByRole("option", { name: "Canada" });
twd.should(canada, "be.selected");
```

#### Negation

```ts
const spain = await screenDom.findByRole("option", { name: "Spain" });
twd.should(spain, "not.be.selected");
```

---

### be.focused

Verifies that an element currently has focus.

#### Syntax

```ts
twd.should(element, "be.focused"): void
```

#### Examples

```ts
const user = userEvent.setup();
const email = await screenDom.findByLabelText("Email");
await user.click(email);
twd.should(email, "be.focused");
```

#### Negation

```ts
const password = await screenDom.findByLabelText("Password");
twd.should(password, "not.be.focused");
```

---

### be.visible

Verifies that an element is visible on the page.

#### Syntax

```ts
twd.should(element, "be.visible"): void
```

#### Examples

```ts
const heading = await screenDom.findByRole("heading", { name: "Orders" });
twd.should(heading, "be.visible");

// Dialogs usually render in a portal, outside the app root
const dialog = await screenDomGlobal.findByRole("dialog", { name: "Confirm" });
twd.should(dialog, "be.visible");
```

#### Negation

```ts
// In the DOM, but hidden with CSS. `findByRole` skips hidden elements, `findByText` does not
const help = await screenDom.findByText("Password rules");
twd.should(help, "not.be.visible");
```

If the element is removed from the page instead of hidden, assert that it is absent:

```ts
await twd.waitFor(() => expect(screenDom.queryByText("Loading...")).to.equal(null));
```

---

### be.hidden

Verifies that an element is in the DOM but hidden.

#### Syntax

```ts
twd.should(element, "be.hidden"): void
```

#### Examples

```ts
const help = await screenDom.findByText("Password rules");
twd.should(help, "be.hidden");
```

#### Negation

```ts
const heading = await screenDom.findByRole("heading", { name: "Orders" });
twd.should(heading, "not.be.hidden");
```

---

## URL Assertions

`twd.url().should()` retries until the assertion passes: by default 30 attempts 100ms apart, so up to 3000ms, the same as `findBy*`. Pass `retries` to change it.

### eq (URL)

Verifies that the current URL matches exactly.

#### Syntax

```ts
await twd.url().should("eq", expectedUrl: string, retries?: number): Promise<string>
```

#### Examples

```ts
// Exact URL matching
await twd.visit("/");
await twd.url().should("eq", "http://localhost:3000/");

await twd.visit("/products");
await twd.url().should("eq", "http://localhost:3000/products");

// With query parameters
await twd.visit("/search?q=laptop&sort=price");
await twd
  .url()
  .should("eq", "http://localhost:3000/search?q=laptop&sort=price");

// After navigation
const user = userEvent.setup();
await user.click(await screenDom.findByRole("link", { name: "Login" }));
await twd.url().should("eq", "http://localhost:3000/login");
```

#### Negation

```ts
await twd.url().should("not.eq", "http://localhost:3000/wrong-page");
```

---

### contain.url

Verifies that the current URL contains a substring.

#### Syntax

```ts
await twd.url().should("contain.url", substring: string, retries?: number): Promise<string>
```

#### Examples

```ts
// Path matching
await twd.visit("/products/category/electronics");
await twd.url().should("contain.url", "/products");
await twd.url().should("contain.url", "electronics");
await twd.url().should("contain.url", "category");

// Domain matching
await twd.url().should("contain.url", "localhost");
await twd.url().should("contain.url", "3000");

// Query parameters
await twd.visit("/search?q=laptop");
await twd.url().should("contain.url", "q=laptop");
await twd.url().should("contain.url", "search");

// After navigation
await userEvent.click(await screenDom.findByRole("link", { name: "Clothing" }));
await twd.url().should("contain.url", "clothing");
```

#### Negation

```ts
await twd.url().should("not.contain.url", "/admin");
await twd.url().should("not.contain.url", "error");
```

### have.pathname

Verifies that the pathname of the current URL is exactly the given value. The origin, the query string and the hash are ignored.

#### Syntax

```ts
await twd.url().should("have.pathname", pathname: string, retries?: number): Promise<string>
```

#### Examples

```ts
await twd.visit("/contacts?page=2#list");
await twd.url().should("have.pathname", "/contacts");

// After navigation
await userEvent.click(await screenDom.findByRole("link", { name: "Contacts" }));
await twd.url().should("have.pathname", "/contacts");
```

#### Negation

```ts
await twd.url().should("not.have.pathname", "/contact");
```

---

## Practical Example

```ts
describe("Contact form", () => {
  it("should show an error until the email is filled in", async () => {
    await twd.visit("/contact");
    const user = userEvent.setup();

    await user.click(await screenDom.findByRole("button", { name: "Send" }));
    const error = await screenDom.findByText("Email is required");
    twd.should(error, "be.visible");

    const email = await screenDom.findByLabelText("Email");
    await user.type(email, "test@example.com");
    twd.should(email, "have.value", "test@example.com");
    await twd.waitFor(() => expect(screenDom.queryByText("Email is required")).to.equal(null));
  });
});
```

## Troubleshooting

### The text does not match

`have.text` needs the whole text. Use `contain.text` for a part of it:

```ts
// The heading says "Welcome, John!"
twd.should(heading, "have.text", "Welcome"); // ❌ Fails
twd.should(heading, "contain.text", "Welcome"); // ✅ Passes
```

### The assertion runs too early

`twd.should` checks once and does not retry. Wait for the state first, either in the query or with [`twd.waitFor`](/api/twd-commands#twd-waitfor-callback-options), and not with a fixed `twd.wait`:

```ts
// The text appears later: findBy* waits for it
twd.should(await screenDom.findByText("Saved"), "be.visible");

// The element is already there and its state changes later
const save = await screenDom.findByRole("button", { name: "Save" });
await twd.waitFor(() => twd.should(save, "be.enabled"));
```

## Elements from `twd.get()`

[`twd.get()`](/api/twd-commands#twd-get-selector) returns a wrapper with its own `.should()`, which takes the same assertions and can be chained:

```ts
const chart = await twd.get(".vendor-chart canvas");
chart.should("be.visible").should("have.attr", "role", "img");
```

## Next Steps

- Explore [TWD Commands](/api/twd-commands) for navigation, mocking and waiting
- Check [Test Functions](/api/test-functions) for organizing tests
