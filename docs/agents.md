---
title: AI Context & Prompts
---

# AI Context & Prompts

This page covers the TWD prompts and context files that help any AI coding assistant (Claude, Cursor, Copilot, Windsurf, etc.) generate correct TWD test code. These prompts work with all AI tools.

::: tip Claude Code users
For the full autonomous experience — where Claude writes tests, runs them, and fixes failures automatically — see [Get started with AI agents](/ai-overview) page.
:::

## Quick Start: Agent Skills (Recommended)

The easiest way to give your AI assistant TWD context — no copy-pasting needed:

```bash
npx skills add BRIKEV/twd-ai
```

This installs TWD skills directly into your AI agent. Works with Cursor, Codex, and [35+ more agents](https://github.com/vercel-labs/skills#available-agents).

For **Claude Code**, use the plugin instead for the full autonomous agent experience:

```bash
claude plugin marketplace add BRIKEV/twd-ai
claude plugin install twd@twd-ai
```

See [Get started with AI agents](/ai-overview) for details.

## Alternative: Manual Setup

If you prefer manual configuration, copy the comprehensive prompt from:

**[`ai-guides/TWD_PROMPT.md`](https://github.com/brikev/twd/blob/main/ai-guides/TWD_PROMPT.md)**

This file contains everything your AI needs to write TWD tests correctly.

### How to Use

| Tool | Instructions |
|------|-------------|
| **Claude Code** | Add to your project's `CLAUDE.md` file |
| **Cursor** | Paste into Settings > Rules for AI or `.cursorrules` |
| **GitHub Copilot** | Add to `.github/copilot-instructions.md` |
| **Windsurf** | Add to your AI context configuration |

---

## Compact Prompt

For quick copy-paste, here's a condensed version with the essentials:

```text
# TWD (Test While Developing) Context

## Overview
TWD is an in-browser test runner. Tests run in the browser (not Node.js). Syntax is similar to Jest/Cypress.

## Core Rules

1. Imports — use in every TWD test file:
   import { twd, userEvent, screenDom, expect } from "twd-js";
   import { describe, it, beforeEach, afterEach } from "twd-js/runner";

2. File naming: *.twd.test.ts or *.twd.test.tsx
   The plugin default pattern matches .ts ONLY. For .tsx tests the project needs
   twd({ testFilePattern: '/**/*.twd.test.{ts,tsx}' }) or they are skipped silently.

3. Async/Await:
   - twd.get() and twd.getAll() are async. Always await them.
   - userEvent methods (click, type) are async. Always await them.
   - Test functions passed to it() should be async.

4. Assertions:
   - Use .should(assertion, value) on elements from twd.get().
   - Common: "have.text", "contain.text", "be.visible", "have.value", "have.class", "be.disabled", "have.attr".
   - Use Chai expect for non-element assertions.

5. Running tests headlessly:
   - npx twd-cli run --test "Suite name" runs a subset; npx twd-cli run runs everything.
   - Do not start the dev server: twd-cli starts it with webServer.command from twd.config.json,
     or uses the one already running. If the key is missing, add
     "webServer": { "command": "npm run dev" }.
   - Read .twd/report/run.json for the result, not the console: outcome ("passed" | "failed" |
     "interrupted"), tests[] with path, status, attempts and error. attempts > 1 on a pass = a retry.
   - .twd/ is rewritten on every run and belongs in .gitignore.

## Common Patterns

### Basic test structure
   import { twd, userEvent, screenDom, expect } from "twd-js";
   import { describe, it, beforeEach } from "twd-js/runner";

   describe("Feature Name", () => {
     beforeEach(() => {
       twd.clearRequestMockRules();
       twd.clearComponentMocks();
     });
     it("should perform an action", async () => { /* test logic */ });
   });

### Selecting elements
   Query priority (avoids flaky tests, the UI renders asynchronously):
   1. findBy* / findAllBy* for every lookup, not just the first one in a test
     const heading = await screenDom.findByRole("heading", { name: "Welcome" });
     const submitBtn = await screenDom.findByRole("button", { name: "Submit" });
     const emailInput = await screenDom.findByLabelText("Email Address");
     // For modals/portals: use screenDomGlobal instead
   2. queryBy* only to assert absence
     expect(screenDom.queryByText("Error")).to.equal(null);
   3. getBy* only inside twd.waitFor(() => ...), never on its own
   4. twd.get() with CSS selectors, last resort when no query above reaches the element
     const container = await twd.get(".custom-container");

### Interactions (userEvent)
   const user = userEvent.setup();
   await user.click(btn);
   await user.type(input, "text");
   // With twd.get(): use .el for raw DOM — await user.click(rawBtn.el);

### Navigation
   await twd.visit("/path");

### Assertions
   message.should("have.text", "Success");
   message.should("contain.text", "saved");
   message.should("be.visible"); message.should("not.be.visible");
   input.should("have.value", "test@example.com");
   message.should("have.class", "success-alert");
   button.should("be.disabled"); button.should("be.enabled");
   checkbox.should("be.checked");
   element.should("have.attr", "type", "submit");
   await twd.url().should("contain.url", "/dashboard");

### Mocking requests
   Define mocks BEFORE the action that triggers the request.
   await twd.mockRequest("getUser", { method: "GET", url: "/api/user", response: { id: 1, name: "John" }, status: 200 });
   await twd.waitForRequest("getUser");

### Component mocking
   // In component: wrap with <MockedComponent name="Chart"><Chart /></MockedComponent>
   // In test:
   twd.mockComponent("Chart", () => <div>Mocked</div>);

### Component tests (Testing Library render)
   Mount one component in isolation, in the same real browser.
   import { render, screen, cleanup } from "@testing-library/react";
   import { componentHost, restorePage } from "./support/componentHost";
   afterEach(() => { cleanup(); restorePage(); });   // browser DOM is not torn down between tests
   render(<AppProvider><Add /></AppProvider>, { container: componentHost() });
   twd.should(await screen.findByText("Add Item"), "be.visible");
   componentHost() detaches the app root and returns a blank div at the top of the page,
   so screen only sees what the test rendered; restorePage() puts the app back.
   Write that helper into the project if it is missing: see https://twd.dev/component-testing
   Use screen (or screenDomGlobal), NOT screenDom: render() mounts outside the app root.
   Use the real providers. Mock only the network, with twd.mockRequest.

### Module stubbing (Sinon)
   Tests run in the browser, so use Sinon for stubs/spies.
   ESM constraint: named exports (export const foo = ...) are IMMUTABLE and CANNOT be stubbed.
   Solution: wrap in an object and export as default.

   // hooks/useAuth.ts — CORRECT (stubbable)
   import { useAuth0 } from "@auth0/auth0-react";
   const useAuth = () => useAuth0();
   export default { useAuth };

   // hooks/useAuth.ts — WRONG (not stubbable)
   export const useAuth = () => useAuth0();

   // In test:
   import authSession from '../hooks/useAuth';
   import Sinon from 'sinon';
   Sinon.stub(authSession, 'useAuth').returns({ isAuthenticated: true, ... });
   // Clean up in beforeEach: Sinon.restore();

## Do's and Don'ts
   DO: await twd.get(); await userEvent actions; use .el when passing twd.get() result to userEvent.
   DO: Clear mocks in beforeEach: twd.clearRequestMockRules(); twd.clearComponentMocks();
   DO: Mock requests BEFORE twd.visit() or triggering the request.
   DON'T: use cy.get or cy.visit (not Cypress); use global describe/it — always import from "twd-js/runner".
   DON'T: assume Node.js (fs, path) is available — tests run in browser.
   DON'T: try to stub named exports (export const fn = ...) — ESM makes them immutable. Wrap in an object and export default.
   DO: use Sinon for module stubs/spies. Always call Sinon.restore() in beforeEach.
```
