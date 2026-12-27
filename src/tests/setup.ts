import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

// jsdom 31.3 ships matchMedia, but always for a 1024px window: it ignores the
// `window.innerWidth = 390` our tests use. Without it, viewports.ts reads innerWidth.
Reflect.deleteProperty(globalThis, 'matchMedia');

// runs a clean after each test case (e.g. clearing jsdom)
afterEach(() => {
  cleanup();
});
