---
title: Getting Started
description: Install TWD and write your first in-browser test for React, Vue, Angular, Solid, Astro, Nuxt, HTMX, or vanilla JS apps
---

# Getting Started

Welcome to TWD (Test While Developing)! This guide will help you set up TWD in your application and write your first test. TWD is a deterministic browser validation layer for your frontend boundaries. It works with any frontend that renders in the browser: SPAs (React, Vue, Angular, Solid), hydrated SSR (React Router, Nuxt), Astro islands, and no-build projects (HTMX, vanilla JS) via a CDN, on Vite, Webpack, or no bundler at all.

::: tip See it before you install
The [live tour](https://try.twd.dev) runs real TWD tests in your browser: a first test, slowed-down runs, API mocking with no backend, and a shop with its full test suite. It takes a few minutes, on a laptop or desktop.
:::

## Installation

Install TWD using your preferred package manager:

::: code-group

```bash [npm]
npm install --save-dev twd-js
```

```bash [yarn]
yarn add --dev twd-js
```

```bash [pnpm]
pnpm add -D twd-js
```

```bash [Vite+]
vp add -D twd-js
```

:::

::: tip No build step? Use a CDN
Plain HTML pages, static sites, and [HTMX](https://htmx.org/) projects can load TWD from a CDN with no bundler and no install, using an import map. See [Vanilla JS](/frameworks#vanilla-js-cdn-no-bundler) and [HTMX](/frameworks#htmx-cdn-no-bundler) in the framework guide.
:::

## Quick Setup

### 1. Add the Vite Plugin

For Vite-based projects (React, Vue, Solid.js, and other Vite-native frameworks), add the `twd()` plugin to your `vite.config.ts`. The plugin auto-loads the sidebar and discovers test files in dev — no entry-file changes required.

::: code-group

```ts [Vite]
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react'; // or vue, solid, etc.
import { twd } from 'twd-js/vite-plugin';

export default defineConfig({
  plugins: [
    react(),
    twd({
      testFilePattern: '/**/*.twd.test.{ts,tsx}',
      open: true,
      position: 'left',
      search: true,                    // Enable search/filter in the sidebar (default: false)
      pace: true,                      // Enable the execution speed selector (default: false)
      mockRules: false,                // Show the mock rules button (default: false)
      serviceWorker: true,             // Enable request mocking (default: true)
      serviceWorkerUrl: '/mock-sw.js', // Custom service worker path (default: '/mock-sw.js')
      // rootSelector: '#my-app',      // (Optional) Override the app root for screenDom queries
    }),
  ],
});
```

```ts [Vite+]
// vite.config.ts
import { defineConfig, lazyPlugins } from 'vite-plus';
import vue from '@vitejs/plugin-vue'; // or react, solid, etc.
import { twd } from 'twd-js/vite-plugin';

export default defineConfig({
  plugins: lazyPlugins(() => [
    vue(),
    twd({
      testFilePattern: '/**/*.twd.test.ts',
      open: true,
      position: 'left',
    }),
  ]),
});
```

:::

The plugin only runs in `vite dev` (`apply: 'serve'`), so production builds never include any TWD code.

The other pages show the Vite setup. In Vite+, the `twd()` options are the same.

::: tip Using Angular or another non-Vite tool?
Skip to [Manual setup for non-Vite projects](#manual-setup-for-non-vite-projects) below.
:::

### 2. Set Up the Service Worker (Optional but recommended)

If you plan to use API mocking, set up the mock service worker:

::: code-group

```bash [Vite]
npx twd-js init public --save
```

```bash [Vite+]
vp exec twd-js init public --save
```

:::

This copies the required `mock-sw.js` file to your public directory.

The worker is only needed in development, so decide how your project handles the file. Pick one:

- **Commit it (recommended)** so every clone and CI run has it, and strip it from production builds with `removeMockServiceWorker()`:

  ```ts
  // vite.config.ts
  import { twd, removeMockServiceWorker } from 'twd-js/vite-plugin';

  export default defineConfig({
    plugins: [
      react(),
      twd(),                     // dev: sidebar, tests, service worker registration
      removeMockServiceWorker(), // build: removes mock-sw.js from the build output
    ],
  });
  ```

  Re-run `npx twd-js init public` after upgrading `twd-js` so the committed worker stays current.

- **Gitignore it** by adding `public/mock-sw.js` to `.gitignore`. Every clone and CI job then has to run `npx twd-js init public` before starting the app, otherwise request mocks silently do not apply. Make sure your production build does not pick up a local copy, for example by still adding `removeMockServiceWorker()`.

See [Production Builds](/tutorial/production-builds) for framework-specific notes.

### 3. Write Your First Test

Create your first test file:

```ts
// src/App.twd.test.ts
import { twd, userEvent, screenDom } from "twd-js";
import { describe, it } from "twd-js/runner";

describe("App Component", () => {
  it("should render the main heading", async () => {
    await twd.visit("/");
    
    // Use screenDom for testing library queries
    const heading = await screenDom.findByRole("heading", { level: 1 });
    twd.should(heading, "be.visible");
  });

  it("should handle button clicks", async () => {
    await twd.visit("/");
    
    const user = userEvent.setup();
    const button = await screenDom.findByRole("button");
    
    await user.click(button);
    
    // Add your assertions here
    const result = await screenDom.findByText("Button clicked!");
    twd.should(result, "be.visible");
  });
});
```

### 4. Run Your App

Start your development server as usual:

```bash
npm run dev
```

You should now see the TWD sidebar in your browser automatically in development mode. Click on it to view and run your tests!

<p align="center">
  <img src="/images/twd_side_bar_success.png" alt="TWD Sidebar showing test execution" width="800">
</p>

### 5. Run Headlessly (Optional)

The same tests run without a browser tab through [twd-cli](/ci-execution), the runner
that CI and [AI agents](/ai-overview) use. Install it:

```bash
npm install --save-dev twd-cli
```

Create `twd.config.json` with the URL of your app and the command that starts it:

```json
{
  "url": "http://localhost:5173",
  "webServer": { "command": "npm run dev" }
}
```

Then run your tests:

```bash
npx twd-cli run
```

If your app is already running, `twd-cli` uses it. If not, it starts it and stops it at the end.

Every run writes a [report folder](/ci-execution#run-report), `.twd/report/`, with a
`run.json` for scripts and agents and an `index.html` to open in a browser. It is
rewritten on every run, so add it to your `.gitignore`:

```
# .gitignore
.twd/
```


## Manual setup for non-Vite projects

If your project doesn't use Vite (e.g. Angular CLI, Webpack, custom bundler), initialize TWD manually in your dev entry point. The `twd()` Vite plugin doesn't apply here, but the underlying `initTWD` API works the same way the plugin does internally.

```tsx
// src/main.tsx (or main.ts)
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

// Only load the test sidebar and tests in development mode
if (import.meta.env.DEV) {
  const { initTWD } = await import('twd-js/bundled');
  const tests = import.meta.glob('./**/*.twd.test.ts');

  initTWD(tests, {
    open: true,
    position: 'left',
    search: true,                    // Enable search/filter in the sidebar (default: false)
    pace: true,                      // Enable the execution speed selector (default: false)
    mockRules: false,                // Show the mock rules button (default: false)
    serviceWorker: true,             // Enable request mocking (default: true)
    serviceWorkerUrl: '/mock-sw.js', // Custom service worker path (default: '/mock-sw.js')
    // rootSelector: '#my-app',      // (Optional) Override the app root for screenDom queries
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

The bundled setup ships React internally, so it works with any framework — the entry-file integration is the only difference.

## File Naming Convention

We recommend naming your test files using the following patterns:

- `*.twd.test.ts`
- `*.twd.test.tsx`
- `*.twd.test.js`
- `*.twd.test.jsx`

You can customize this pattern in your test loader using different glob patterns.

## Development Workflow

1. **Write tests** alongside your components
2. **Run tests** using the browser sidebar
3. **See instant feedback** as you develop
4. **Mock external systems** (APIs, auth, feature flags) for deterministic results
5. **Iterate quickly** with live reloading

<div class="concept-video">
  <DeferredVideo
    src="/videos/twd-concept-write.mp4"
    poster="/images/twd-concept-write-poster.jpg"
    label="A test is written in the editor and saved. It appears in the TWD sidebar of the app that is already open, and clicking its play button runs it: the checkout form fills in, Pay is pressed and the test passes."
    name="write and run video"
  />
</div>

## Next Steps

- Learn about [Writing Tests](/writing-tests) in detail
- Explore [API Mocking](/api-mocking) capabilities  
- Follow the [Tutorial](/tutorial/) for step-by-step learning
- Browse the [API Reference](/api/) for all available methods

## Troubleshooting


### Tests Not Loading

Make sure you:
1. Are running in development mode (`vite dev` / `import.meta.env.DEV` is true)
2. Used a file name that matches your `testFilePattern`. The default is
   `'/**/*.twd.test.ts'`, which matches `.ts` only. If your tests are `.tsx` or
   `.jsx`, set `twd({ testFilePattern: '/**/*.twd.test.{ts,tsx}' })` or they will
   be skipped silently.
3. Added `twd()` to the `plugins` array in your `vite.config.ts` (Vite projects), or have the manual `initTWD` logic in your entry file (non-Vite projects)

### Service Worker Issues

If API mocking isn't working:
1. Run `npx twd-js init public --save` to install the service worker
2. Make sure request mocking is enabled (`serviceWorker: true` is the default in both the plugin and `initTWD`)
3. Check the browser console for service worker registration errors

### Test Duplication on HMR

If you're using the `twd()` Vite plugin, full-reload on test edits is handled automatically — no extra plugin needed.

For manual (non-Vite) setups where you notice test entries duplicating when you edit test files during development, add the TWD HMR plugin alongside `initTWD`:

```ts
// vite.config.ts
import { twdHmr } from 'twd-js/vite-plugin';

export default defineConfig({
  plugins: [
    // ... other plugins
    twdHmr(),
  ],
});
```

This plugin forces a full page reload when TWD test files change, preventing duplicate test entries.

## Getting Help

- 📖 [Browse the documentation](/api/)
- 🐛 [Report issues](https://github.com/BRIKEV/twd/issues)
- 💬 [Join discussions](https://github.com/BRIKEV/twd/discussions)
