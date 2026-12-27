import { settle, wait } from '../utils/wait';
import { log } from '../utils/log';
import { clearDetourRedirect, setDetourRedirect } from '../utils/diagnostics';
import { pace } from '../pace';

const DELAY = 100;
const SIDEBAR_ROOT_ID = 'twd-sidebar-root';
/**
 * How long a visit to the current URL stays on the throwaway route waiting
 * for the app to leave its screen. An app that changes nothing in the DOM for
 * an unknown route would otherwise hold every such visit for ever.
 */
const APP_REACTION_TIMEOUT = 500;
/**
 * An app with no router changes nothing for the throwaway route, so each of
 * its visits to the current URL would wait the whole timeout. After this many
 * unanswered waits, and none answered, the wait is skipped until the page
 * reloads. One answer is enough to keep waiting for good: an app that has a
 * router does not stop having one.
 */
const UNANSWERED_LIMIT = 2;

let appHasReacted = false;
let unansweredWaits = 0;
let redirectedWithoutDom = false;

/** For tests: forget what earlier visits learned about the app. */
export const resetVisitState = (): void => {
  appHasReacted = false;
  unansweredWaits = 0;
  redirectedWithoutDom = false;
  clearDetourRedirect();
};

/** Path, query string and hash of `url`, resolved against the page. */
const resolveUrl = (url: string): string => {
  const target = new URL(url, window.location.href);
  return target.pathname + target.search + target.hash;
};

/**
 * The part of `url` that a router matches its routes against: the path, plus
 * the route in the hash for a hash router. The query string and an anchor are
 * left out, because changing them keeps the same screen mounted.
 */
const routeOf = (url: string): string => {
  const { pathname, hash } = new URL(url, window.location.href);
  return hash.startsWith('#/') ? pathname + hash.split('?')[0] : pathname;
};

/**
 * A route no app defines. A hash router reads its route from the hash and
 * ignores the path, so for it the route goes in the hash: on a plain path it
 * would see its root route, render that screen in passing, and unmount
 * nothing at all when the root is the screen being visited.
 */
const throwawayRoute = (target: string): string => {
  const name = `__dummy_${Math.random().toString(36).slice(2)}`;
  const usesHashRoutes =
    window.location.hash.startsWith('#/') ||
    new URL(target, window.location.href).hash.startsWith('#/');
  return usesHashRoutes
    ? `${window.location.pathname}${window.location.search}#/${name}`
    : `/${name}`;
};

/**
 * Resolves `true` once something outside the TWD sidebar changed in the DOM,
 * or `false` after `timeout`. A router that renders in a low-priority transition can
 * take several frames to leave the current screen on a busy machine, so a
 * fixed short delay is not a wait for it.
 */
const waitForAppReaction = (timeout: number): Promise<boolean> =>
  new Promise((resolve) => {
    const sidebar = document.getElementById(SIDEBAR_ROOT_ID);
    const finish = (reacted: boolean) => {
      observer.disconnect();
      clearTimeout(timer);
      resolve(reacted);
    };
    const observer = new MutationObserver((records) => {
      if (records.some((record) => !sidebar?.contains(record.target))) finish(true);
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    const timer = setTimeout(() => finish(false), timeout);
  });

export const visit = async (url: string, reload?: boolean): Promise<void> => {
  log(`visit("${url}")`);

  // A navigation to the route the page is already on, even with another query
  // string or anchor, keeps the screen mounted with the previous test's state.
  // Going through a route that does not exist first unmounts it.
  // Resolved before the detour: afterwards a relative `url` would resolve
  // against the throwaway route.
  const target = resolveUrl(url);
  const needsDetour = routeOf(target) === routeOf(window.location.href) || reload;
  if (needsDetour) {
    const detour = throwawayRoute(target);
    const detourRoute = routeOf(detour);
    // Start observing before dispatching popstate so a synchronous redirect or
    // unmount inside the listener is not missed as "no DOM change".
    const reaction =
      appHasReacted || unansweredWaits < UNANSWERED_LIMIT
        ? waitForAppReaction(APP_REACTION_TIMEOUT)
        : null;
    window.history.pushState({}, '', detour);
    window.dispatchEvent(new PopStateEvent('popstate'));
    let reacted = false;
    if (reaction) {
      reacted = await reaction;
      if (reacted) appHasReacted = true;
      else unansweredWaits += 1;
    }
    await settle();
    const redirected = routeOf(window.location.href) !== detourRoute;
    if (redirected && ((reaction && !reacted) || redirectedWithoutDom)) {
      redirectedWithoutDom = true;
      setDetourRedirect(routeOf(target));
    }
  }

  // Then navigate to the target route
  window.history.pushState({}, '', needsDetour ? target : url);
  window.dispatchEvent(new PopStateEvent('popstate'));
  await wait(DELAY);
  await pace();
};
