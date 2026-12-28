import { readFileSync } from 'fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'path';

// `import.meta.url` is empty in the CommonJS build, and `__dirname` does not
// exist in the ES one.
const currentDir =
  typeof __dirname === 'undefined' ? dirname(fileURLToPath(import.meta.url)) : __dirname;

/**
 * Reads the worker of the installed twd-js. Keep this file directly in `src/`:
 * `../dist` is then the right path both from here, for the example apps, and
 * from the published `dist/`.
 */
export const readMockServiceWorker = () =>
  readFileSync(resolve(currentDir, '../dist/mock-sw.js'), 'utf8');
