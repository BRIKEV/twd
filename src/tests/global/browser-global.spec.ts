import { describe, it, expect } from 'vitest';
import * as TWD from '../../browser-global';
import * as publicApi from '../../index';

// Exports of twd-js that window.TWD leaves out on purpose. Anything else added
// to src/index.ts must also be exported from src/browser-global.ts.
const NOT_IN_GLOBAL = [
  // React-only setup: the global build uses initTWD instead.
  'TWDSidebar',
  'initTests',
  // Theme helpers for the React sidebar.
  'defaultTheme',
  'injectTheme',
];

// src/browser-global.ts is the entry of dist/twd.global.js, the IIFE build that
// exposes window.TWD for classic <script> tags. Everything a single-file
// prototype needs must come from that one global.
describe('global build entry', () => {
  it('exposes the sidebar initializer', () => {
    expect(typeof TWD.initTWD).toBe('function');
  });

  it('exposes the test API', () => {
    expect(TWD.twd).toBeTypeOf('object');
    expect(TWD.userEvent).toBeDefined();
    expect(TWD.screenDom).toBeDefined();
    expect(TWD.screenDomGlobal).toBeDefined();
    expect(typeof TWD.expect).toBe('function');
  });

  it('exposes the scoped and attribute queries', () => {
    expect(typeof TWD.within).toBe('function');
    expect(typeof TWD.queryByAttribute).toBe('function');
    expect(typeof TWD.queryAllByAttribute).toBe('function');
    expect(typeof TWD.logRoles).toBe('function');
    expect(typeof TWD.configureScreenDom).toBe('function');
  });

  it('exposes every twd-js export apart from the React-only ones', () => {
    const missing = Object.keys(publicApi).filter(
      (name) => !NOT_IN_GLOBAL.includes(name) && !(name in TWD),
    );
    expect(missing).toEqual([]);
  });

  it('exposes the runner', () => {
    expect(typeof TWD.describe).toBe('function');
    expect(typeof TWD.it).toBe('function');
    expect(typeof TWD.beforeEach).toBe('function');
    expect(typeof TWD.afterEach).toBe('function');
  });
});
