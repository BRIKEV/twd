---
title: Production Builds
description: Build production-ready apps without including test code or mock service workers
---

# Production Builds

Learn how to build production-ready applications without including test code or mock service workers.

## Why Remove Test Code from Production?

When building for production, you want to:

- **Reduce bundle size** - Remove test files and mock service workers
- **Improve performance** - Eliminate development-only code
- **Enhance security** - Don't expose test infrastructure
- **Clean deployment** - Only ship what users need

## Automatic Test Exclusion

TWD automatically handles most production concerns:

### Test Files Are Not Bundled

```
src/
├── components/
│   ├── Button.tsx          ✅ Included in production
│   └── Header.tsx          ✅ Included in production
├── tests/
│   ├── button.twd.test.ts  ❌ Excluded from production
│   └── header.twd.test.ts  ❌ Excluded from production
└── utils/
    └── helpers.ts          ✅ Included in production
```

Test files (`.twd.test.ts` or `.twd.test.js`) are automatically excluded from your production bundle.

## Removing the Service Worker

With the `twd()` plugin there is nothing to remove: the dev server serves the mock service worker, and it is never part of the build.

You need this section only if your project has a `mock-sw.js` file in `public/`, because Vite copies that folder into the build.

### Using the Vite Plugin

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { removeMockServiceWorker } from 'twd-js/vite-plugin';

export default defineConfig({
  plugins: [
    react(),
    removeMockServiceWorker(), // build: removes mock-sw.js from the build output
  ],
});
```

If the worker has a custom path, pass it: `removeMockServiceWorker({ fileName: 'workers/mock-sw.js' })`.

### What the Plugin Does

```bash
# During build process
npm run build

# Plugin output
🧹 twd: removed mock-sw.js from dist

# Or, if public/ has the worker but the client build does not
⚠️  twd: mock-sw.js was not found in dist, nothing was removed. ...
```

The plugin:
- Only runs during build (`apply: 'build'`)
- Removes the worker from the output directory of each build, so a custom `build.outDir` or React Router v7's `build/client` works without extra configuration
- Skips server builds silently, since Vite only copies `public/` into the client output
- Warns when `public/` has the worker but the client build does not, because something else may copy it
- Says nothing when there is no worker at all

### Nuxt

If you have a `mock-sw.js` in `public/`, Nuxt copies it into `.output/public` outside the Vite build, so the plugin cannot see the file there and prints the warning above. Remove it after the build instead:

```json
{
  "scripts": {
    "build": "nuxt build && rm -f .output/public/mock-sw.js"
  }
}
```

### Manual Removal (Alternative)

If you do not use Vite, remove the file manually from your build output:

```json
{
  "scripts": {
    "build": "react-scripts build && rm -f build/mock-sw.js",
    "build:win": "react-scripts build && del build\\mock-sw.js"
  }
}
```

## Troubleshooting

### Service Worker Still in Build

If `mock-sw.js` appears in your production build:

1. **Check for a file in `public/`**: with the `twd()` plugin you can delete it. If you need to keep it, check the plugin configuration:
   ```ts
   // Make sure plugin is added correctly
   import { removeMockServiceWorker } from 'twd-js/vite-plugin';
   
   export default defineConfig({
     plugins: [
       react(),
       removeMockServiceWorker() // Must be here
     ]
   });
   ```

2. **Verify build command**:
   ```bash
   # Make sure you're running build, not dev
   npm run build  # ✅ Correct
   npm run dev    # ❌ Wrong for production
   ```

3. **Check plugin output**:
   ```bash
   # Look for plugin messages during build
   npm run build
   # Should see: 🧹 twd: removed mock-sw.js from dist
   ```
