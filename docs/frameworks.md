---
title: Browser testing for React, Vue, Angular, Nuxt and HTMX apps
description: Run integration tests in the real browser for React, Vue, Angular, Nuxt and HTMX apps, on Vite, Webpack or a CDN. Setup guide for each framework with TWD.
---

# Framework Integration

TWD runs your tests in the real browser, so it works with any frontend that renders there: SPAs like React, Vue, Angular, and Solid; hydrated SSR like React Router, Redux Waypoint and Nuxt; and no-build projects like HTMX and vanilla JS, via a CDN. On Vite, Webpack, or no bundler at all.

- **With Vite or Vite+**, add the `twd()` plugin: [React](#react), [Vue](#vue), [Solid](#solid), [React Router](#react-router-framework-mode), [Redux Waypoint](#redux-waypoint), [Nuxt](#nuxt).
- **[Without Vite](#without-vite)**, start TWD from your entry point: [Angular](#angular), [Create React App and Webpack](#create-react-app-cra), [Vanilla JS](#vanilla-js-cdn-no-bundler), [HTMX](#htmx-cdn-no-bundler).

## React

TWD works seamlessly with any Vite-based React application. **We recommend using the `twd()` Vite plugin** — it auto-loads the sidebar and discovers test files in dev with no entry-file changes.

**[View React Examples](https://github.com/BRIKEV/twd/tree/main/examples)** - Multiple React examples available in the repository.

### Recommended: Vite Plugin

Add the `twd()` plugin to your `vite.config.ts`:

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { twd } from 'twd-js/vite-plugin';

export default defineConfig({
  plugins: [
    react(),
    twd({
      testFilePattern: '/**/*.twd.test.{ts,tsx}',
      open: true,
      position: 'left',
      serviceWorker: true,             // Enable request mocking (default: true)
      serviceWorkerUrl: '/mock-sw.js', // Custom service worker path (default: '/mock-sw.js')
    }),
  ],
});
```

The plugin only runs in `vite dev` (`apply: 'serve'`) — it's a no-op in production builds.

#### twd() Plugin Options

The `twd()` plugin accepts the following options:

- **`testFilePattern`** (`string`, optional) - Glob pattern for discovering test files. Default: `'/**/*.twd.test.ts'`. This matches `.ts` only. For `.tsx` test files (including component tests) use `'/**/*.twd.test.{ts,tsx}'`.
- **`open`** (`boolean`, optional) - Whether the sidebar is open by default. Default: `true`
- **`position`** (`"left" | "right"`, optional) - Sidebar position. Default: `"left"`
- **`serviceWorker`** (`boolean`, optional) - Whether to initialize request mocking. Default: `true`
- **`serviceWorkerUrl`** (`string`, optional) - URL where the dev server serves the service worker. Default: `'/mock-sw.js'`, under Vite's `base`
- **`theme`** (`Partial<TWDTheme>`, optional) - Custom theme configuration. See [Theming](/theming) for details.
- **`search`** (`boolean`, optional) - Whether to show the search/filter input in the sidebar. Default: `false`
- **`pace`** (`boolean`, optional) - Whether to show the execution speed selector in the sidebar, which slows a run down so you can watch it. Default: `false`
- **`mockRules`** (`boolean`, optional) - Whether to show the mock rules button in the sidebar, which counts the triggered mock rules and logs them to the console. Default: `false`
- **`rootSelector`** (`string`, optional) - Overrides the app root that `screenDom` queries search in. See [Configuring a custom root](/testing-library#configuring-a-custom-root).

**Examples:**

```ts
// Minimal setup — uses all defaults
twd();

// Custom sidebar configuration
twd({ open: false, position: 'right' });

// Custom test file pattern
twd({ testFilePattern: '/**/*.spec.{ts,tsx}' });

// Disable request mocking
twd({ serviceWorker: false });

// Enable test filtering in the sidebar
twd({ search: true });

// Enable the execution speed selector, to watch a run step by step
twd({ pace: true });

// All options together
twd({
  testFilePattern: '/**/*.twd.test.{ts,tsx}',
  open: true,
  position: 'right',
  serviceWorker: true,
  serviceWorkerUrl: '/my-mock-sw.js',
  theme: { primary: '#2563eb', background: '#ffffff' },
});
```

::: tip Theming
Learn more about customizing the TWD sidebar appearance in the [Theming](/theming) guide.
:::

### Manual setup on Vite

The plugin covers almost every Vite project. If you need logic it does not expose, such as starting TWD only under a condition, call [`initTWD`](/api/#initialization) in your entry file instead of adding `twd()`:

```ts
// src/main.ts
if (import.meta.env.DEV) {
  const { initTWD } = await import('twd-js/bundled');
  const tests = import.meta.glob('./**/*.twd.test.{ts,tsx}');
  initTWD(tests, { open: true });
}
```

If tests appear twice in the sidebar after you edit a test file, add `twdHmr()` from `twd-js/vite-plugin` to your Vite plugins. The `twd()` plugin already does this.

## Testing shadcn Components

If you're using shadcn/ui components in your React application, we've created a comprehensive guide with TWD patterns specifically for testing shadcn components:

**[shadcn Testing Guide](https://brikev.github.io/twd-shadcn/)** - Patterns and best practices for testing shadcn/ui components with TWD.

## Vue

For Vue applications, use the `twd()` Vite plugin. The plugin is framework-agnostic and the bundled version it uses internally ships React separately, so it doesn't conflict with your Vue runtime.

**[Vue Example Repository](https://github.com/BRIKEV/twd-vue-example)** - Complete working example with advanced scenarios.

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { twd } from 'twd-js/vite-plugin';

export default defineConfig({
  plugins: [
    vue(),
    twd({
      testFilePattern: '/**/*.twd.test.ts',
      open: true,
      position: 'left',
    }),
  ],
});
```

Your `src/main.ts` stays untouched — no `initTWD` import needed:

```ts
// src/main.ts
import { createApp } from 'vue';
import App from './App.vue';

createApp(App).mount('#app');
```

## Solid

For Solid.js applications, use the `twd()` Vite plugin. The bundled version handles its React runtime internally and doesn't conflict with your Solid runtime.

**[Solid Example Repository](https://github.com/BRIKEV/twd-solid-example)** - Complete Solid.js integration example.

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import solid from 'vite-plugin-solid';
import { twd } from 'twd-js/vite-plugin';

export default defineConfig({
  plugins: [
    solid(),
    twd({
      testFilePattern: '/**/*.twd.test.ts',
      open: true,
      position: 'left',
    }),
  ],
});
```

Your `src/main.tsx` stays untouched:

```tsx
// src/main.tsx
/* @refresh reload */
import { render } from 'solid-js/web';
import App from './App';

const root = document.getElementById('root');
if (!(root instanceof HTMLElement)) {
  throw new Error('Root element not found.');
}

render(() => <App />, root);
```

### Notes for Solid

- This setup works with **Solid + Vite** applications.
- Solid Start compatibility has not been tested yet, but may work with similar configuration.

## React Router (Framework Mode)

TWD works with React Router v7 in framework mode (including SSR), but the setup has one quirk that other Vite-based SPAs don't. The `twd()` plugin injects its bootstrap script via Vite's `transformIndexHtml` hook — and that hook never fires for SSR-framework HTML, because React Router's dev middleware renders `app/root.tsx` itself instead of serving a Vite-controlled `index.html`. Plugin auto-injection silently no-ops. The fix is to point at the virtual module manually from `app/root.tsx`.

The rest of the testing model is the same as any TWD project: use `createRoutesStub` to mount a route with stubbed loaders/actions, and let your backend tests cover the real loader/action code as plain async functions.

::: info
TWD focuses on **client-side UI behavior**. Server-side loaders and actions are tested separately as pure functions — they're plain async code that returns data.
:::

**[React Router + TWD Example](https://github.com/BRIKEV/twd-react-router)** — complete working repo, including CI with `twd-cli`.

### Setup

1. **Add the plugins to `vite.config.ts`**:

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import { reactRouter } from '@react-router/dev/vite';
import { twd } from 'twd-js/vite-plugin';

export default defineConfig({
  plugins: [
    reactRouter(),
    twd({
      testFilePattern: '/**/*.twd.test.{ts,tsx}',
      serviceWorker: false, // unless you actually use API mocking
    }),
  ],
  server: {
    warmup: {
      clientFiles: [
        './app/twd-tests/**/*.twd.test.{ts,tsx}',
        './app/root.tsx',
      ],
    },
  },
  optimizeDeps: {
    include: ['twd-js/bundled'],
  },
});
```

The `server.warmup` and `optimizeDeps` blocks aren't cosmetic — they're a workaround for SSR mode. Vite's dep scanner doesn't walk virtual modules, so it discovers their transitive deps lazily on the first browser request, optimizes them, and triggers an auto-reload to serve the optimized bundle. Locally that's a quick refresh; in headless CI (twd-cli + Puppeteer with a 10s timeout) it's a hard failure — the bootstrap restarts mid-load and `waitForSelector('#twd-sidebar-root')` times out. Warming the client files and pre-bundling the entry means no first-request optimization fires, so the sidebar mounts on first hit both locally and in CI.

2. **Inject the bootstrap script in `app/root.tsx`**, dev-only:

```tsx
// app/root.tsx — inside <Layout>'s <head>
{import.meta.env.DEV && (
  <script type="module" src="/@id/virtual:twd/init" />
)}
```

The plugin still registers the virtual module and Vite still serves it at `/@id/...` — we just point at it ourselves from the SSR'd root template. The `import.meta.env.DEV` guard keeps the tag out of production.

::: tip
The `/@id/...` URLs assume Vite `base` is `/`. If you change `base`, prefix accordingly. The same manual-injection pattern applies to other SSR frameworks that don't pipe through `transformIndexHtml` (SvelteKit, Nuxt, …).
:::

3. **Add a dedicated testing route** to your route configuration:

```ts
// app/routes.ts
import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("todos", "routes/todolist.tsx"),
  route("testing", "routes/testing-page.tsx"), // Add this route
] satisfies RouteConfig;
```

4. **Create the testing page** — an empty mount container. No `clientLoader` and no `initTWD` call: the plugin handles initialization through the `<script>` tag from step 2.

```tsx
// app/routes/testing-page.tsx
export default function TestPage() {
  return (
    <div data-testid="testing-page" style={{ width: '100%', height: '100vh', padding: '20px' }}>
      <h1 style={{ opacity: 0.5, fontFamily: 'system-ui, sans-serif' }}>TWD Test Page</h1>
      <p style={{ opacity: 0.5, fontFamily: 'system-ui, sans-serif' }}>
        This page is used as a mounting point for TWD tests.
      </p>
    </div>
  );
}
```

5. **Create a test helper** that navigates to `/testing` and gives each test a fresh React root:

```tsx
// app/twd-tests/utils.ts
import { createRoot } from "react-dom/client";
import { twd, screenDomGlobal } from "twd-js";

let root: ReturnType<typeof createRoot> | undefined;

export async function setupReactRoot() {
  if (root) {
    root.unmount();
    root = undefined;
  }

  await twd.visit('/testing');
  const container = await screenDomGlobal.findByTestId('testing-page');
  root = createRoot(container);
  return root;
}
```

### Example Test

```tsx
import { createRoutesStub, useLoaderData, useParams, useMatches } from "react-router";
import { createRoot } from "react-dom/client";
import { setupReactRoot } from "./utils";
import { twd, screenDom } from "twd-js";
import { describe, it, beforeEach } from "twd-js/runner";
import Home from "../routes/home";

describe("Home Page Test", () => {
  let root: ReturnType<typeof createRoot> | undefined;

  beforeEach(async () => {
    root = await setupReactRoot();
  });

  it("should render home page with loader data", async () => {
    // Create a route stub with mocked loader
    const Stub = createRoutesStub([
      {
        path: "/",
        Component: () => {
          const loaderData = useLoaderData();
          const params = useParams();
          const matches = useMatches() as any;
          return <Home loaderData={loaderData} params={params} matches={matches} />;
        },
        loader() {
          return { title: "Home Page test" };
        },
      },
    ]);

    // Render the stub
    root!.render(<Stub />);
    await twd.wait(300);
    
    // Assert the rendered content
    const h1 = await screenDom.findByRole('heading', { level: 1 });
    twd.should(h1, 'have.text', 'Home Page test');
  });
});
```

This approach validates React Router routes at the frontend boundary — loaders and actions are mocked, so you're testing how your UI responds to data, not whether the backend returns it correctly.

## Redux Waypoint

TWD works with [Redux Waypoint](https://waypoint.reduxjs.org/), and the tests can use your real loaders, actions, middleware and sessions with no mocked requests. Waypoint renders its own HTML, so the `twd()` plugin has no `index.html` to add its script to. You load it from the root layout instead.

**[Redux Waypoint + TWD Example](https://github.com/BRIKEV/twd-redux-waypoint)**: an outdoor store tested from the catalog to a confirmed order, with CI, video recordings and one coverage report for browser and server code.

### Setup

1. **Add the plugins to `vite.config.ts`**. The service worker is off because loaders run on the server, where it cannot intercept their requests:

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import { waypoint } from '@reduxjs/waypoint-vite';
import { twd, twdHmr } from 'twd-js/vite-plugin';

export default defineConfig({
  plugins: [
    waypoint(),
    twd({ testFilePattern: '/twd-tests/**/*.twd.test.ts', serviceWorker: false }),
    twdHmr(),
  ],
});
```

2. **Create `TwdSetup`**. It loads the sidebar after hydration, because the sidebar changes the margins of `<html>` and React would report a mismatch. It also gives the tests access to Waypoint's router:

```tsx
// twd-tests/TwdSetup.tsx
import { useEffect } from 'react';
import { useNavigate } from '@reduxjs/waypoint';

declare global {
  interface Window {
    waypointNavigate?: (url: string) => void;
  }
}

export default function TwdSetup() {
  const navigate = useNavigate();

  // Lets the tests navigate with Waypoint's router
  useEffect(() => {
    window.waypointNavigate = (url) => navigate(url);
  }, [navigate]);

  // Load the sidebar after hydration
  useEffect(() => {
    if (document.querySelector('script[data-twd]')) return;
    const script = document.createElement('script');
    script.type = 'module';
    script.src = '/@id/virtual:twd/init';
    script.dataset.twd = '';
    document.head.append(script);
  }, []);

  return null;
}
```

3. **Render it in your root layout**, in development only, and wrap the app in `#root` so TWD knows where to search:

```tsx
// routes/layout.tsx
{import.meta.env.DEV && <TwdSetup />}
<div id="root">
  {/* header and children */}
</div>
```

4. **Add a `visit()` helper** and use it instead of `twd.visit()`, which makes Waypoint 0.9 reload the document and stops the run:

```ts
// twd-tests/app.ts
import { expect, twd } from 'twd-js';

export async function visit(url: string) {
  const { href } = new URL(url, location.href);
  window.waypointNavigate!(url);
  await twd.waitFor(() => expect(location.href).to.equal(href), { timeout: 5000 });
}
```

### Example Test

```ts
// twd-tests/storefront.twd.test.ts
import { screenDom, twd, userEvent } from 'twd-js';
import { describe, it } from 'twd-js/runner';
import { visit } from './app';

describe('Storefront', () => {
  it('opens the catalog from the homepage', async () => {
    await visit('/');
    await userEvent.click(await screenDom.findByRole('link', { name: 'Browse gear' }));
    twd.should(await screenDom.findByRole('heading', { name: 'Gear catalog' }), 'be.visible');
  });
});
```

::: tip Start every test clean
The session on the server, the Redux store and the state of a page that is already open all survive between tests. The [example repo](https://github.com/BRIKEV/twd-redux-waypoint#4-reset-state-between-tests) shows how to reset all three.
:::

## Nuxt

TWD works with Nuxt 4 (Vite-based, SSR). Like React Router, Nuxt renders its HTML through its own server (Nitro) instead of a Vite-controlled `index.html`, so the `twd()` plugin's `transformIndexHtml` injection never fires — you point at the virtual module manually from `app.vue`. Nuxt also needs a small HMR plugin: on Vite 7 the test files load through a virtual module and aren't in Vite's watched module graph, so editing one doesn't trigger a reload on its own.

**[Nuxt + TWD Example](https://github.com/BRIKEV/twd-nuxt-example)** — Nuxt 4 with a SQLite-backed todo list, tested in the browser against the real backend.

### Setup

1. **Add the `twd()` plugin and the HMR plugin to `nuxt.config.ts`** (install the watcher with `npm install -D chokidar`):

```ts
// nuxt.config.ts
import chokidar from 'chokidar';
import type { Plugin } from 'vite';
import { twd } from 'twd-js/vite-plugin';

// Full-reload the browser when a .twd.test file changes. On Nuxt 4 / Vite 7
// the test files load through a virtual module and aren't in Vite's watched
// module graph, so neither HMR nor Vite's own watcher sees the edit.
function twdTestHmr(): Plugin {
  const isTestFile = (file: string) => /\.twd\.test\.tsx?$/.test(file);
  return {
    name: 'twd-test-hmr',
    apply: 'serve',
    configureServer(server) {
      const watcher = chokidar.watch(server.config.root, {
        ignored: (path) => /node_modules|\.nuxt|\.output|\.git/.test(path),
        ignoreInitial: true,
      });
      const reload = (file: string) => {
        if (!isTestFile(file)) return;
        // Drop the cached module so the reload serves fresh code.
        const graph = server.environments?.client?.moduleGraph ?? server.moduleGraph;
        for (const mod of graph.getModulesByFile(file) ?? []) {
          graph.invalidateModule(mod);
        }
        server.ws.send({ type: 'full-reload', path: '*' });
      };
      watcher.on('change', reload).on('add', reload).on('unlink', reload);
      server.httpServer?.once('close', () => void watcher.close());
    },
  };
}

export default defineNuxtConfig({
  vite: {
    plugins: [
      twd({
        testFilePattern: '/**/*.twd.test.{ts,tsx}',
        serviceWorkerUrl: '/mock-sw.js', // needed for request mocking, see below
      }),
      twdTestHmr(),
    ],
  },
});
```

2. **Inject the bootstrap script in `app.vue`**, dev-only:

```vue
<script setup lang="ts">
if (import.meta.dev) {
  useHead({
    script: [{ src: '/_nuxt/@id/virtual:twd/init', type: 'module' }],
  });
}
</script>

<template>
  <div>
    <NuxtPage />
  </div>
</template>
```

The plugin still registers the virtual module and Vite still serves it at `/@id/...` — you're just pointing the SSR'd template at it. Note the `/_nuxt/` prefix: that's Nuxt's Vite `base`. The `import.meta.dev` guard keeps the tag out of production.

Run `npm run dev` and the sidebar mounts next to your app.

::: warning Set `serviceWorkerUrl` to mock requests
By default the worker is served under that same `/_nuxt/` base. A service worker only controls the pages under its own path, so your pages would never use it. With `serviceWorkerUrl: '/mock-sw.js'` it controls the whole site. Nuxt does not print the `TWD: mocking worker at` line in the terminal.
:::

::: tip Testing against a real backend
Nuxt runs `useFetch` and `$fetch` as real browser requests on client navigation, so you can test pages against your real Nitro routes and database instead of mocking them. A dev-only reset endpoint (guarded by `import.meta.dev`) gives each test a clean starting point. The [example repo](https://github.com/BRIKEV/twd-nuxt-example) shows the full pattern.
:::

## Without Vite

The `twd()` plugin needs Vite. Everywhere else, you call `initTWD` from `twd-js/bundled` in your development entry point and give it your test files. `initTWD` takes the same options as the plugin, except `testFilePattern`. To mock requests, run `npx twd-js init public` too: it copies the service worker that the plugin serves for you.

What changes between tools is how you list the test files and how you keep TWD out of production:

| Project | Test files | Development only |
|---|---|---|
| [Angular](#angular) | Listed by hand | `TWD_ENABLED`, a `define` constant in `angular.json` |
| [Create React App and Webpack](#create-react-app-cra) | `require.context` | `process.env.NODE_ENV` |
| [Vanilla JS](#vanilla-js-cdn-no-bundler) and [HTMX](#htmx-cdn-no-bundler) | Listed by hand | Your own page or server |

`import.meta.glob` and `import.meta.env.DEV` belong to Vite and do not work in these projects.

## Angular

Angular CLI uses esbuild, not vanilla Vite, so the `twd()` Vite plugin doesn't apply. Angular projects use the manual bundled setup with `initTWD`. You'll typically need to build the `tests` object explicitly since Angular's build tooling doesn't support `import.meta.glob` the same way.

**[Angular Example Repository](https://github.com/BRIKEV/twd-angular-example)** - Working Angular integration example.

```ts
// src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Replaced at build time by the `define` option in angular.json (see below).
// Declared as possibly undefined so a missing `define` cannot throw at module scope.
declare const TWD_ENABLED: boolean | undefined;

if (typeof TWD_ENABLED !== 'undefined' && TWD_ENABLED) {
  const { initTWD } = await import('twd-js/bundled');

  // Define your test files manually or use a compatible glob importer
  const tests = {
    './twd-tests/helloWorld.twd.test.ts': () => import('./twd-tests/helloWorld.twd.test'),
    './twd-tests/todoList.twd.test.ts': () => import('./twd-tests/todoList.twd.test'),
  };

  // Initialize TWD - request mocking is automatically initialized by default
  initTWD(tests, { open: true, position: 'left' });
} else if (typeof TWD_ENABLED === 'undefined') {
  console.warn('[TWD] TWD_ENABLED is not defined — add the `define` option to angular.json.');
}

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
```

Then declare `TWD_ENABLED` in `angular.json` — **off by default**, opted into under `development` only:

```jsonc
"build": {
  "options": {
    "define": { "TWD_ENABLED": "false" }
  },
  "configurations": {
    "development": {
      "define": { "TWD_ENABLED": "true" }
    }
  }
}
```

::: warning Don't use `isDevMode()` as the guard
`isDevMode()` works at runtime, but it is a *function call* — esbuild cannot prove the branch is dead, so it keeps the branch and emits every `await import()` inside it as a lazy chunk. In the Angular example that is **+580 K in `dist/` (332 K → 912 K, 2 chunks → 10)**, including a copy of React the app never executes. The chunks are never fetched at runtime, so it is dead weight in the deployed artifact rather than a performance bug — and it is easy to miss, because the *initial* bundle only grows by ~1 kB, so budgets and Lighthouse stay quiet.

A `define` constant is a literal by the time esbuild sees it, so the whole block is dead-code eliminated.
:::

::: danger Keep the `typeof` check
A bare `if (TWD_ENABLED)` throws `TWD_ENABLED is not defined` at module scope if the `define` is missing or a new build configuration forgets it — that happens *before* `bootstrapApplication`, so the page renders nothing at all. `typeof TWD_ENABLED !== 'undefined' && TWD_ENABLED` boots normally and warns instead.
:::

## Create React App (CRA)

Create React App uses Webpack instead of Vite, so there is no `twd()` plugin — you initialize TWD manually with `initTWD` from `twd-js/bundled` and discover test files with Webpack's `require.context`.

**[CRA Example](https://github.com/BRIKEV/twd-create-react-app)** - Complete Create React App integration with react-router loaders/actions, json-server, CI execution, and contract validation.

First, install the mock service worker into your public directory:

```bash
npx twd-js init public
```

Then initialize TWD in your entry file:

```js
// src/index.js (or src/index.tsx)
if (process.env.NODE_ENV === "development") {
  // Use Webpack's context feature to load all test files
  const context = require.context("./", true, /\.twd\.test\.ts$/);

  // Build a Vite-like object of async importers
  const testModules = {};
  context.keys().forEach((key) => {
    testModules[key] = async () => {
      // Webpack requires modules synchronously, so wrap in Promise.resolve
      return Promise.resolve(context(key));
    };
  });

  const { initTWD } = await import('twd-js/bundled');

  initTWD(testModules, {
    open: true,
    search: true,
    serviceWorker: true,
    serviceWorkerUrl: '/mock-sw.js',
  });
}
```

`initTWD` accepts the same options as the Vite plugin (minus `testFilePattern`, which is handled by the `require.context` regex here).

### Notes for CRA

- **TypeScript test files work in a JavaScript project.** CRA's Babel pipeline strips types from `.twd.test.ts` files even without the `typescript` package installed — you just don't get type checking on them.
- **Exclude TWD tests from Jest.** CRA's Jest test matcher also picks up `*.twd.test.ts` files, but they only run in the browser. Exclude them in your `test` script:

  ```json
  "test": "react-scripts test --testPathIgnorePatterns=src/twd-tests"
  ```

- **Recommended: relax Jest/Testing Library ESLint rules for TWD tests.** CRA's `react-app/jest` ESLint preset treats TWD test files as Jest tests and flags chai-style assertions like `expect(...).to.deep.equal(...)` with `jest/valid-expect`, which breaks dev-server compilation. Add an override to `eslintConfig` in `package.json`:

  ```json
  "eslintConfig": {
    "extends": ["react-app", "react-app/jest"],
    "overrides": [
      {
        "files": ["src/twd-tests/**/*", "**/*.twd.test.*"],
        "settings": {
          "testing-library/utils-module": "off",
          "testing-library/custom-renders": "off",
          "testing-library/custom-queries": "off"
        },
        "rules": {
          "jest/valid-expect": "off",
          "jest/valid-expect-in-promise": "off"
        }
      }
    ]
  }
  ```

- This approach also works for other Webpack-based React setups.

## Vanilla JS (CDN, no bundler)

If your project has no build step at all (a plain HTML page, a static site, or anything served as-is), you can load TWD straight from a CDN. No `npm install`, no bundler. TWD's bundled entry is self-contained, so an [import map](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script/type/importmap) is all you need.

**[Vanilla JS Example Repository](https://github.com/BRIKEV/twd-vanillajs)** - Complete no-build example with a counter page, a todo list, API mocking, and CI.

Add an import map and boot TWD from your entry HTML:

```html
<!-- index.html -->
<script type="importmap">
  {
    "imports": {
      "twd-js": "https://esm.sh/twd-js@1.8.2",
      "twd-js/runner": "https://esm.sh/twd-js@1.8.2/runner",
      "twd-js/bundled": "https://esm.sh/twd-js@1.8.2/bundled"
    }
  }
</script>

<main id="app">
  <!-- your app -->
</main>

<script type="module">
  import { initTWD } from 'twd-js/bundled';

  // No bundler means no import.meta.glob, so list your test files by hand:
  initTWD(
    {
      './tests/helloWorld.twd.js': () => import('./tests/helloWorld.twd.js'),
      './tests/todoList.twd.js': () => import('./tests/todoList.twd.js'),
    },
    { open: true, position: 'left', serviceWorker: true, serviceWorkerUrl: '/mock-sw.js' },
  );
</script>
```

Your test files import from the same bare specifiers the import map defines:

```js
// tests/helloWorld.twd.js
import { twd, userEvent, screenDom } from 'twd-js';
import { describe, it } from 'twd-js/runner';

describe('Counter', () => {
  it('increments on click', async () => {
    const button = await screenDom.findByRole('button', { name: /clicks:/i });
    await userEvent.setup().click(button);
    twd.should(button, 'have.text', 'Clicks: 1');
  });
});
```

### Classic script tag (no import map, no modules)

Some environments run classic scripts but block import maps and `<script type="module">`: sandboxed previews, chat attachments rendered as pages, some CMS pages. For those, TWD ships a browser global build, `dist/twd.global.js`, that puts the whole API on `window.TWD`:

```html
<script src="https://cdn.jsdelivr.net/npm/twd-js@1.13.0/dist/twd.global.js"></script>

<main id="app">
  <!-- your app -->
</main>

<script>
  const { initTWD, describe, it, twd, userEvent, screenDom } = window.TWD;

  initTWD(
    {
      scenarios: async () => {
        describe('Counter', () => {
          it('increments on click', async () => {
            const button = await screenDom.findByRole('button', { name: /clicks:/i });
            await userEvent.setup().click(button);
            twd.should(button, 'have.text', 'Clicks: 1');
          });
        });
      },
    },
    { open: true, serviceWorker: false },
  );
</script>
```

`window.TWD` exposes `initTWD`, the test API (`twd`, `userEvent`, `screenDom`, `screenDomGlobal`, `expect`) and the runner (`describe`, `it`, `beforeEach`, `afterEach`). Tests are declared inline, inside the functions you pass to `initTWD`. This build is meant for prototypes and demos, so turn the service worker off: request mocking needs `mock-sw.js` served from your own origin, which these environments usually can't do.

### Notes for Vanilla JS

- **Use esm.sh.** It resolves TWD's internal React dependency automatically, so the import map stays to three lines. Pin the version (`twd-js@1.8.2`) so loads stay deterministic.
- **The service worker is served from your own origin.** Browsers only register same-origin service workers, so the library loads from the CDN but `mock-sw.js` must sit on your domain. Run `npx twd-js init public` (or download it from the CDN) and point `serviceWorkerUrl` at it. Request mocking then works exactly like a bundled setup.
- **Give TWD an app root.** With no framework root element, wrap your app in a known root such as `<div id="app">` (or pass `rootSelector` to `initTWD`) so `screenDom` queries stay scoped.
- **Tests survive a migration.** These are plain Testing Library queries and TWD commands. If you later move this app to React, Vue, or Solid, the same test files keep working, only the setup changes.

## HTMX (CDN, no bundler)

[HTMX](https://htmx.org/) apps have no build step either, so TWD loads from a CDN the same way as [Vanilla JS](#vanilla-js-cdn-no-bundler) above. Load HTMX, then add the TWD import map alongside it.

**[HTMX Example Repository](https://github.com/BRIKEV/twd-htmx)** - Complete no-build HTMX example with a counter, a todo list, a small HTML backend, and CI.

```html
<!-- index.html -->
<script src="https://unpkg.com/htmx.org@2.0.10/dist/htmx.min.js"></script>
<script type="importmap">
  {
    "imports": {
      "twd-js": "https://esm.sh/twd-js@1.8.2",
      "twd-js/runner": "https://esm.sh/twd-js@1.8.2/runner",
      "twd-js/bundled": "https://esm.sh/twd-js@1.8.2/bundled"
    }
  }
</script>

<main id="app">
  <button hx-get="/api/todos" hx-target="#todos" hx-swap="innerHTML">Load todos</button>
  <ul id="todos"></ul>
</main>

<script type="module">
  import { initTWD } from 'twd-js/bundled';
  initTWD(
    { './tests/todoList.twd.js': () => import('./tests/todoList.twd.js') },
    { open: true, position: 'left', serviceWorker: true, serviceWorkerUrl: '/mock-sw.js' },
  );
</script>
```

The TWD service worker intercepts HTMX's requests (service workers see XHR and `fetch` alike), so the CDN, service-worker, and app-root notes from [Vanilla JS](#notes-for-vanilla-js) apply here too.

### Notes for HTMX

- **HTMX swaps HTML, so test against a real backend.** HTMX expects endpoints to return HTML fragments, not JSON. The cleanest way to test that is to run against your real HTML-returning backend and reset it between tests, the same pattern the [Nuxt example](#nuxt) uses. A dev-only reset endpoint gives each test a clean starting point.
- **API mocking is JSON-oriented today.** `twd.mockRequest` serializes responses as JSON, which fits JSON APIs. First-class HTML-fragment mocking for hypermedia frameworks is on the roadmap; until then, prefer real-backend testing for HTMX's HTML endpoints.

## Framework Support Philosophy

TWD is designed for **deterministic frontend boundary validation**. It focuses on frameworks that provide:

- **Explicit execution** - Clear control over when and how components render
- **Deterministic behavior** - Predictable rendering and state management
- **Fast feedback loops** - Quick test execution and hot module replacement

TWD works with any frontend that renders in the browser and exposes an explicit, testable boundary. This includes SPAs, hydrated SSR frameworks like **React Router**, **Redux Waypoint** and **Nuxt** where loaders and data fetching are explicit, and no-build projects served from a CDN. The one setup TWD does not target is the **Next.js App Router**, where the server owns rendering and data-loading together, since there is no explicit browser boundary to test there yet.

TWD officially supports:
- **React (SPA)** - Standard Vite-based React applications
- **React Router (Framework Mode)** - Including SSR mode, with explicit loaders and `createRoutesStub`
- **Redux Waypoint (SSR)** - Tested against the real loaders, actions and sessions
- **Nuxt (SSR)** - Nuxt 4 with client-side `useFetch`/`$fetch`, testable against the real backend
- **Vue, Angular, Solid.js** - Other SPA frameworks
- **Vanilla JS and HTMX** - Any no-build project, loaded from a CDN with an import map

## Other Frameworks

We're actively working on adding more framework recipes and integrations. If you're using a framework not listed here:

1. **Check if it's Vite-based** - If so, the standard Vite setup should work
2. **Check if it uses Webpack** - Adapt the CRA setup above
3. **Browse our [examples directory](https://github.com/BRIKEV/twd/tree/main/examples)** - See working examples for multiple frameworks
4. **Share your setup** - We'd love to hear about your integration! [Open an issue](https://github.com/BRIKEV/twd/issues) or [start a discussion](https://github.com/BRIKEV/twd/discussions)

## Framework Support Roadmap

We plan to add official support and documentation for:

- **Svelte** - Framework support in development

## Getting Help

If you're having trouble integrating TWD with your framework:

- 📖 Check the [Getting Started Guide](/getting-started) for the Vite setup
- 📚 Review the [Installation Tutorial](/tutorial/installation) for step-by-step instructions
- 🐛 [Report issues](https://github.com/BRIKEV/twd/issues) if you encounter problems
- 💬 [Join discussions](https://github.com/BRIKEV/twd/discussions) to share your setup or ask questions

