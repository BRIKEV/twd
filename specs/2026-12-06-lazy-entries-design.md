# Lazy entries endpoint — design

## Problem

Vite's dev server transforms a module the first time the browser asks for it. In an app with
lazy routes, the first test to visit a screen pays for transforming that screen's whole import
graph. On a laptop that is invisible. On a small CI runner, with React Compiler and istanbul both
running Babel over every module, it takes longer than the 3 s a test waits for its first request:

- measured on a synthetic app of about 2,850 modules (`BRIKEV/twd-stress-test`), 8 of the 12 first
  visits took more than 3 s in CI, against 0 on a laptop;
- every other test took 0.2 s in both places.

Loading each lazy screen once before the run moves that cost out of the tests. With a warm-up, 0 of
12 first visits took more than 1.1 s across 10 CI runs.

A warm-up needs to know which modules are the lazy screens. Asking the user for a list is the
wrong answer: the people writing the tests usually do not know their app starts slowly, the list
has to be worked out per app, and it goes stale when a route is added.

## Decision

The `twd()` plugin finds the lazy screens itself and serves the list. The runner (`twd-cli`) does
the warm-up; this package only answers "what is lazy here?".

### Detection

Every module the dev server transforms is scanned for dynamic `import()` calls with a constant
specifier. Each specifier is resolved the way Vite resolves it (aliases included) and recorded as a
lazy entry.

- The hook is `transform` with `order: 'post'`, so the code is JavaScript by the time it is
  scanned, whatever it was written in.
- Scanning uses `es-module-lexer`, bundled into the plugin. A module it cannot parse is skipped.
- A module with no `import(` text is not scanned at all.
- Entries are stored per importer and replaced when that importer is transformed again, so an
  edit that removes a lazy import removes its entry.

What is not an entry:

- **The test files.** They are dynamic imports of the plugin's own virtual module
  (`import.meta.glob`). Importing one again would register its tests twice, so the virtual module
  is never scanned.
- **Dependencies.** An importer or a target under `node_modules` is ignored; dependencies are
  pre-bundled and are not what is slow.
- **Imports with a query** (`?worker`, `?raw`, ...) and imports whose specifier is not a constant.

Vite's module graph cannot answer this question. In Vite 8, `ModuleNode.staticImportedUrls` holds
every local import, static and dynamic alike, despite its name. That is why the plugin scans the
code itself.

### Endpoint

`GET <base>__twd/lazy-entries` responds with:

```json
{ "entries": ["/src/pages/orders.tsx", "/src/features/orders/presentation/tab-orders/index.ts"] }
```

- Each entry is a URL the browser can pass to `import()`: the resolved `base`, then the path from
  the project root. A file outside the root is served as `<base>@fs/<absolute path>`.
- The list is sorted and has no duplicates.
- It holds what the server has seen so far. Loading a lazy page is what makes the server transform
  it and find the lazy tabs inside, so a client asks, loads what is new, and asks again until
  nothing new appears.
- The response is `Cache-Control: no-store`.

The path and the response shape are a contract with `twd-cli`. Add fields; do not rename or
remove them.

## Out of scope

- **Projects without Vite.** No plugin, no endpoint. A warm-up there needs another source for the
  list.
- **The warm-up itself**, its opt-in and the hint that suggests it. Those live in `twd-cli`.
- **Dependencies only the tests import** (for example `@testing-library/dom` imported directly).
  They are discovered after the page loads and force a second dependency bundle. It is the same
  family as `SCANNER_BLIND_SPOTS` and deserves its own change.
