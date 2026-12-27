import { describe, expect, it, beforeEach, vi } from 'vitest';
import { twd } from '../..';
import { resetVisitState } from '../../commands/visit';
import { getDetourRedirect } from '../../utils/diagnostics';

describe('twd visit command', () => {
  beforeEach(() => {
    // Reset to root path before each test
    window.history.replaceState({}, '', '/');
    resetVisitState();
  });

  it('should change the URL when visiting a new page', async () => {
    expect(window.location.pathname).toBe('/');
    await twd.visit('/new-page');
    expect(window.location.pathname).toBe('/new-page');
  });

  it('should handle visiting the same page twice', async () => {
    expect(window.location.pathname).toBe('/');
    await twd.visit('/same-page');
    expect(window.location.pathname).toBe('/same-page');

    // Visit the same page again - should still work
    await twd.visit('/same-page');
    expect(window.location.pathname).toBe('/same-page');
  });

  it('should handle visiting root path from different pages', async () => {
    await twd.visit('/some-page');
    expect(window.location.pathname).toBe('/some-page');

    await twd.visit('/');
    expect(window.location.pathname).toBe('/');
  });

  it('should handle visiting pages with query parameters', async () => {
    await twd.visit('/page?param=value');
    expect(window.location.pathname).toBe('/page');
    expect(window.location.search).toBe('?param=value');
  });

  it('should handle visiting pages with hash fragments', async () => {
    await twd.visit('/page#section');
    expect(window.location.pathname).toBe('/page');
    expect(window.location.hash).toBe('#section');
  });

  it('should handle visiting complex URLs with both query and hash', async () => {
    await twd.visit('/page?param=value&other=test#section');
    expect(window.location.pathname).toBe('/page');
    expect(window.location.search).toBe('?param=value&other=test');
    expect(window.location.hash).toBe('#section');
  });

  it('should dispatch popstate events when navigating', async () => {
    const popstateHandler = vi.fn();
    window.addEventListener('popstate', popstateHandler);

    await twd.visit('/test-page');

    // Should have dispatched at least one popstate event
    expect(popstateHandler).toHaveBeenCalled();

    window.removeEventListener('popstate', popstateHandler);
  });

  it('should dispatch multiple popstate events when visiting the same page', async () => {
    const popstateHandler = vi.fn();
    window.addEventListener('popstate', popstateHandler);

    await twd.visit('/same-path');

    popstateHandler.mockClear();
    await twd.visit('/same-path');

    // Should dispatch more events when visiting same path (dummy route + target route)
    expect(popstateHandler.mock.calls.length).toBeGreaterThan(1);

    window.removeEventListener('popstate', popstateHandler);
  });

  it('should handle special characters in URLs', async () => {
    const specialUrl = '/page with spaces & symbols!';
    await twd.visit(specialUrl);
    // Browser URL-encodes special characters
    expect(window.location.pathname).toBe('/page%20with%20spaces%20&%20symbols!');
  });

  it('should handle empty string URL', async () => {
    await twd.visit('');
    // Empty string defaults to root path
    expect(window.location.pathname).toBe('/');
  });

  it('should handle deeply nested paths', async () => {
    const deepPath = '/level1/level2/level3/level4/page';
    await twd.visit(deepPath);
    expect(window.location.pathname).toBe(deepPath);
  });

  it('should preserve history stack when navigating', async () => {
    const initialLength = window.history.length;

    await twd.visit('/page1');
    await twd.visit('/page2');
    await twd.visit('/page3');

    // Each visit should add to history
    expect(window.history.length).toBeGreaterThan(initialLength);
  });

  it('should handle rapid successive visits', async () => {
    const visits = ['/rapid1', '/rapid2', '/rapid3', '/rapid4'];

    // Visit multiple pages rapidly
    for (const path of visits) {
      await twd.visit(path);
    }

    // Should end up on the last visited page
    expect(window.location.pathname).toBe('/rapid4');
  });

  it('should handle visiting the same page from different states', async () => {
    const targetPage = '/target-page';

    // Visit from root
    await twd.visit(targetPage);
    expect(window.location.pathname).toBe(targetPage);

    // Visit from another page
    await twd.visit('/intermediate');
    await twd.visit(targetPage);
    expect(window.location.pathname).toBe(targetPage);

    // Visit same page again (this tests the dummy route logic)
    await twd.visit(targetPage);
    expect(window.location.pathname).toBe(targetPage);
  });
});

describe('twd visit to the URL the page is already on', () => {
  // Stands in for an app with a router: it leaves the current screen some time after a
  // navigation, the way a router that renders in a low-priority transition does.
  const mountApp = (reactsAfterMs: number | null) => {
    const screen = document.createElement('div');
    screen.textContent = 'screen';
    document.body.appendChild(screen);
    const seen: { path: string; screenWasGone: boolean }[] = [];
    const onPopState = () => {
      const path = window.location.pathname + window.location.search;
      seen.push({ path, screenWasGone: !screen.isConnected });
      if (path.startsWith('/__dummy_') && reactsAfterMs !== null) {
        setTimeout(() => screen.remove(), reactsAfterMs);
      }
    };
    window.addEventListener('popstate', onPopState);
    return {
      seen,
      unmount: () => {
        window.removeEventListener('popstate', onPopState);
        screen.remove();
      },
    };
  };

  beforeEach(() => {
    document.body.innerHTML = '';
    resetVisitState();
  });

  it('goes through a throwaway route when the URL has a query string', async () => {
    window.history.replaceState({}, '', '/customers/1?tab=refunds');
    const app = mountApp(0);

    await twd.visit('/customers/1?tab=refunds');

    expect(app.seen).toHaveLength(2);
    expect(app.seen[0].path).toMatch(/^\/__dummy_/);
    expect(app.seen[1].path).toBe('/customers/1?tab=refunds');
    app.unmount();
  });

  // The router keeps the same route, so the screen would keep the state of the previous test.
  it.each([
    ['query string', '/customers/1?tab=orders', '/customers/1?tab=refunds'],
    ['anchor', '/customers/1', '/customers/1#notes'],
  ])('goes through a throwaway route when only the %s differs', async (_part, from, to) => {
    window.history.replaceState({}, '', from);
    const app = mountApp(60);

    await twd.visit(to);

    expect(app.seen).toHaveLength(2);
    expect(app.seen[0].path).toMatch(/^\/__dummy_/);
    expect(app.seen[1].screenWasGone).toBe(true);
    expect(window.location.href).toBe(window.location.origin + to);
    app.unmount();
  });

  it('goes straight to the target when the path differs', async () => {
    window.history.replaceState({}, '', '/customers/1?tab=orders');
    const app = mountApp(0);

    await twd.visit('/customers/2?tab=orders');

    expect(app.seen.map((entry) => entry.path)).toEqual(['/customers/2?tab=orders']);
    app.unmount();
  });

  // 10ms used to be the whole wait. An app that had not left the screen by then saw two
  // navigations ending where it started, kept the screen mounted and never asked for its data.
  it('waits on the throwaway route until the app has left the screen', async () => {
    window.history.replaceState({}, '', '/orders');
    const app = mountApp(60);

    await twd.visit('/orders');

    expect(app.seen[1]).toEqual({ path: '/orders', screenWasGone: true });
    app.unmount();
  });

  it('ignores what changes inside the TWD sidebar while it waits', async () => {
    window.history.replaceState({}, '', '/orders');
    const sidebar = document.createElement('div');
    sidebar.id = 'twd-sidebar-root';
    document.body.appendChild(sidebar);
    const app = mountApp(60);
    setTimeout(() => sidebar.appendChild(document.createElement('p')), 5);

    await twd.visit('/orders');

    expect(app.seen[1]).toEqual({ path: '/orders', screenWasGone: true });
    app.unmount();
  });

  it('does not wait for ever on an app that never reacts', async () => {
    window.history.replaceState({}, '', '/orders');
    const app = mountApp(null);
    const startedAt = Date.now();

    await twd.visit('/orders');

    expect(Date.now() - startedAt).toBeLessThan(1500);
    expect(app.seen.map((entry) => entry.path)[1]).toBe('/orders');
    app.unmount();
  });

  // An app with no router: every test visiting '/' would otherwise pay the whole timeout.
  it('stops waiting for an app that has never reacted', async () => {
    window.history.replaceState({}, '', '/');
    const app = mountApp(null);
    await twd.visit('/');
    await twd.visit('/');
    const startedAt = Date.now();

    await twd.visit('/');

    expect(Date.now() - startedAt).toBeLessThan(400);
    expect(app.seen.slice(-2).map((entry) => entry.path)).toEqual([
      expect.stringMatching(/^\/__dummy_/),
      '/',
    ]);
    app.unmount();
  });

  it('keeps waiting for an app that reacted once, however slow it is later', async () => {
    window.history.replaceState({}, '', '/orders');
    const fast = mountApp(0);
    await twd.visit('/orders');
    fast.unmount();
    for (let attempt = 0; attempt < 2; attempt++) {
      const silent = mountApp(null);
      await twd.visit('/orders');
      silent.unmount();
    }
    const slow = mountApp(60);

    await twd.visit('/orders');

    expect(slow.seen[1]).toEqual({ path: '/orders', screenWasGone: true });
    slow.unmount();
  });

  // A hash router reads its route from the hash and ignores the path: on a plain throwaway
  // path it sees its root route, so the root screen was never unmounted.
  it('puts the throwaway route in the hash for an app with hash routes', async () => {
    window.history.replaceState({}, '', '/app/?lang=es#/orders');
    const visited: string[] = [];
    const onPopState = () => visited.push(window.location.href.replace(window.location.origin, ''));
    window.addEventListener('popstate', onPopState);

    await twd.visit('/app/?lang=es#/orders');

    window.removeEventListener('popstate', onPopState);
    expect(visited[0]).toMatch(/^\/app\/\?lang=es#\/__dummy_/);
    expect(visited[1]).toBe('/app/?lang=es#/orders');
  });

  it('compares the route in the hash for an app with hash routes', async () => {
    window.history.replaceState({}, '', '/app/#/orders?page=1');
    const visited: string[] = [];
    const onPopState = () => visited.push(window.location.href.replace(window.location.origin, ''));
    window.addEventListener('popstate', onPopState);

    await twd.visit('/app/#/orders?page=2');
    await twd.visit('/app/#/customers');

    window.removeEventListener('popstate', onPopState);
    expect(visited).toEqual([
      expect.stringMatching(/^\/app\/#\/__dummy_/),
      '/app/#/orders?page=2',
      '/app/#/customers',
    ]);
  });

  it('keeps the throwaway route in the path when the hash is an anchor', async () => {
    window.history.replaceState({}, '', '/docs#install');
    const visited: string[] = [];
    const onPopState = () => visited.push(window.location.href.replace(window.location.origin, ''));
    window.addEventListener('popstate', onPopState);

    await twd.visit('/docs#install');

    window.removeEventListener('popstate', onPopState);
    expect(visited[0]).toMatch(/^\/__dummy_/);
    expect(visited[1]).toBe('/docs#install');
  });

  it('records detourRedirected when an unknown route redirects with no DOM change', async () => {
    window.history.replaceState({}, '', '/');
    const onPopState = () => {
      if (window.location.pathname.startsWith('/__dummy_')) {
        window.history.replaceState({}, '', '/');
      }
    };
    window.addEventListener('popstate', onPopState);

    await twd.visit('/');

    window.removeEventListener('popstate', onPopState);
    expect(getDetourRedirect()).toBe('/');
  });

  it('keeps recording detourRedirected after UNANSWERED_LIMIT on a redirecting app', async () => {
    window.history.replaceState({}, '', '/');
    const onPopState = () => {
      if (window.location.pathname.startsWith('/__dummy_')) {
        window.history.replaceState({}, '', '/');
      }
    };
    window.addEventListener('popstate', onPopState);

    await twd.visit('/');
    await twd.visit('/');
    window.__TWD_DETOUR_REDIRECT__ = { route: null };
    await twd.visit('/');

    window.removeEventListener('popstate', onPopState);
    expect(getDetourRedirect()).toBe('/');
  });

  it('does not record detourRedirected when a redirect changes the DOM', async () => {
    window.history.replaceState({}, '', '/');
    const screen = document.createElement('div');
    screen.textContent = 'home';
    document.body.appendChild(screen);
    const onPopState = () => {
      if (window.location.pathname.startsWith('/__dummy_')) {
        screen.remove();
        window.history.replaceState({}, '', '/');
      }
    };
    window.addEventListener('popstate', onPopState);

    await twd.visit('/');

    window.removeEventListener('popstate', onPopState);
    expect(getDetourRedirect()).toBeNull();
  });

  it('does not record detourRedirected once waiting is skipped for an unresponsive app', async () => {
    window.history.replaceState({}, '', '/');
    const silent = mountApp(null);
    await twd.visit('/');
    await twd.visit('/');
    silent.unmount();

    const onPopState = () => {
      if (window.location.pathname.startsWith('/__dummy_')) {
        window.history.replaceState({}, '', '/');
      }
    };
    window.addEventListener('popstate', onPopState);

    await twd.visit('/');

    window.removeEventListener('popstate', onPopState);
    expect(getDetourRedirect()).toBeNull();
  });
});
