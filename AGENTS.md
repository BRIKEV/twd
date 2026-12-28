# AGENTS.md

Guidance for any AI agent working in this repository (Claude Code, Codex, Cursor, Copilot and others). `CLAUDE.md` only imports this file, so edit this one.

## Contributing Changes

**To add a feature, fix a bug, change behavior, or do a docs or chore change, you must follow the `contributing` skill: [`.claude/skills/contributing/SKILL.md`](./.claude/skills/contributing/SKILL.md).** In Claude Code, run `/contributing <issue number>`. In any other agent, read that file before doing anything else and follow its phases in order. Releases and dependency bumps do not need it.

## Project Overview

TWD (Test While Developing) is an in-browser testing library that runs tests directly in the browser with a sidebar UI for instant visual feedback. It's designed for SPAs with deterministic, client-side UI testing - not suitable for SSR-first architectures (Next.js App Router, server-side features).

## Common Commands

```bash
# Development
npm run dev                    # Vite dev server

# Build (outputs to dist/)
npm run build                  # Full build: vite + service worker + bundle

# Testing with Vitest
npm test                       # Run tests in watch mode
npm run test:ci                # Run tests with coverage (CI mode)
npm test src/tests/ui/twdSidebar.spec.tsx  # Run specific test file

# Documentation (VitePress)
npm run docs:dev               # Dev documentation server
npm run docs:build             # Build documentation
```

## Architecture

### Entry Points

- **`src/index.ts`** - Main public API exporting `twd`, `expect`, `userEvent`, `screenDom`
- **`src/twd.ts`** - Core TWD API (element selection, assertions, mocking, navigation)
- **`src/runner.ts`** - Test execution engine (`describe`, `it`, `beforeEach`, `afterEach`)
- **`src/bundled.tsx`** - Preact-based bundled version for framework-agnostic use (Vue, Angular, Solid)
- **`src/runner-ci.ts`** - CI/headless execution with results reporting
- **`src/vite-plugin.ts`** - Vite plugin utilities for HMR and mock service worker

### Key Modules

- **`src/asserts/`** - Assertion implementations (`have.text`, `be.visible`, `have.class`, etc.)
- **`src/commands/`** - Test commands (`mockBridge.ts` for request mocking via service worker, `visit.ts` for navigation)
- **`src/ui/`** - Preact components for the sidebar UI (`TWDSidebar.tsx`, `TestList.tsx`)
- **`src/proxies/`** - Wrappers for `@testing-library/user-event` and `@testing-library/dom`
- **`src/initializers/`** - Test and sidebar initialization logic
- **`src/cli/`** - CLI tool for service worker installation (`npx twd-js init public`)

### Package Exports

```
twd-js           → Main API
twd-js/runner    → Test runner (describe, it, hooks)
twd-js/bundled   → Framework-agnostic Preact bundle
twd-js/runner-ci → CI execution
twd-js/vite-plugin → Vite plugin
twd-js/ui        → UI components (includes MockedComponent)
dist/twd.global.js → IIFE build exposing window.TWD (entry: src/browser-global.ts)
```

When adding a public export to `src/index.ts`, also export it from `src/browser-global.ts` so `window.TWD` gets it. `src/tests/global/browser-global.spec.ts` fails otherwise; add a name to its `NOT_IN_GLOBAL` list only when it makes no sense without React (like `TWDSidebar`).

## Key Concepts

### Two Setup Approaches
- **Bundled (recommended)**: `initTWD()` from `twd-js/bundled` - handles React dependencies, auto-initializes mocking. Required for non-React frameworks.
- **Standard (React only)**: Manual `initTests()` with `TWDSidebar` component for full control.

### Element Selection
- **Testing Library (recommended)**: `screenDom` for scoped queries excluding sidebar, `screenDomGlobal` for portal-rendered elements (modals)
- **TWD Native**: `twd.get(selector)` returns TWDElemAPI with chainable `.should()` method

### Mocking Patterns
- **API Mocking**: `twd.mockRequest()` with TWD's built-in service worker. The `twd()` Vite plugin serves the worker in development. Without the plugin, `npx twd-js init public` copies it.
- **Component Mocking**: Wrap with `MockedComponent` from `twd-js/ui`, then mock with `twd.mockComponent()`
- **Module Mocking**: Use Sinon library. Hooks must be exported as object properties (not named exports) due to ESM limitations.

### Important Gotchas
- `twd.initRequestMocking()` only needs to be called ONCE in main entry (bundled does this automatically)
- Always `twd.clearRequestMockRules()` and `twd.clearComponentMocks()` in `beforeEach` for test isolation
- Mock requests/components BEFORE visiting the page that uses them
- Use `twd.setInputValue()` only for special inputs (range, color, date) - use `userEvent` for text inputs
- If tests duplicate on HMR, add `twdHmr()` plugin to Vite config

### CI Execution
- Use `twd-cli` package or custom Puppeteer script with `twd-js/runner-ci`
- Configure via `twd.config.json` in repo root
- Puppeteer 24+ requires explicit browser install: `npx puppeteer browsers install chrome`

## Testing

Tests use Vitest with jsdom environment. Test files are in `src/tests/` mirroring the source structure. Setup file at `src/tests/setup.ts` configures Testing Library jest-dom matchers.

### Write the tests first

For every feature and bug fix, write the tests **before** the implementation:

1. Write the tests that describe the new behavior (or reproduce the bug).
2. Run them and confirm they **fail**, and fail for the expected reason.
3. Only then write the implementation, and run them until they pass.

A test written after the code tends to describe what the code does rather
than what it should do, and is never seen failing, so nothing proves it can
catch a regression. If an existing test turns out to be wrong for the new
behavior, update it in the first step too, before touching the code.

## Development Workflow

For testing changes in a real app context, use `examples/twd-test-app/`. Run `npm run build` once from the repo root first, because the app takes the mock service worker and the sidebar from `dist/`:

```bash
npm run build
cd examples/twd-test-app
npm install
npm run dev
```

There is no worker to copy: the `twd()` plugin serves `dist/mock-sw.js`. After a new build, start the app once with `npx vite --force`. Vite caches the sidebar bundle and would keep loading the old one.

Test files in that app import directly from source (`../../../../src/`), so changes are immediately reflected.

## Design Specs and Plans

Design documents live in `specs/` at the repo root, never in `docs/`.

**Commit the design doc. Do NOT commit implementation plans.** A plan is
scaffolding for building the feature: it is written to be executed once, and it
goes stale the moment the code lands. It stays local. The design doc is the
durable record of what was built and why, so that one belongs in the repo.

Naming follows `specs/YYYY-MM-DD-<topic>-design.md` for the design and
`specs/YYYY-MM-DD-<topic>-plan.md` for the plan, which makes the two easy to
tell apart when staging.

## Release Process

When releasing a new version, update the following files:

1. **`package.json`** - Update the `"version"` field
2. **`src/constants/version.ts`** - Update `TWD_VERSION` constant
3. **`src/constants/version_cli.js`** - Update `TWD_VERSION` constant
4. **Run `npm install`** - Updates `package-lock.json`
5. **`CHANGELOG.md`** - Add new version entry at the top with changes since the previous version

Use `git log v<previous-version>..HEAD --oneline` to see commits since the last release.

### Publishing takes two steps, and a green workflow is only the first

`publish.yml` triggers on `release: published` and authenticates with npm
**Trusted Publishing** — a GitHub OIDC token, no `NPM_TOKEN`. It runs
`npm stage publish`, which uploads the tarball and defers proof-of-presence, so
**the version is not live when the job goes green**. Finish it by approving the
stage in npm's UI, or with `npm stage approve <stage-id>` (`npm stage list` to
find it, `npm stage reject <stage-id>` to discard). The deferral is deliberate:
the credential CI holds can stage a release but cannot complete one.

Two consequences:

- `npm stage publish` needs **npm 11.15.0 or newer** and `node:24` ships
  11.13.0, so the workflow upgrades npm first. Do not remove that step.
- The trust is registered against this repository **and the workflow filename**
  (`publish.yml`). Renaming or moving that file revokes it and it has to be
  re-registered on npm. Because `release` events run the **default branch's**
  copy of a workflow, an edit to `publish.yml` only takes effect once it is on
  `main` — never on the release branch that needs it.
