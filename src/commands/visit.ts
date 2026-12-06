import { settle, wait } from '../utils/wait';
import { log } from '../utils/log';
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

/** For tests: forget what earlier visits learned about the app. */
export const resetVisitState = (): void => {
  appHasReacted = false;
  unansweredWaits = 0;
};

/** Path, query string and hash of the page as it is now. */
const currentUrl = (): string =>
  window.location.pathname + window.location.search + window.location.hash;

/** `url` resolved against the page, in the same shape as `currentUrl()`. */
const resolveUrl = (url: string): string => {
  const target = new URL(url, window.location.href);
  return target.pathname + target.search + target.hash;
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

  // A navigation to the URL the page is already on changes nothing for a
  // router, so the screen would stay mounted with the previous test's state
  // and never ask for its data again. Going through a route that does not
  // exist first unmounts it. The whole URL is compared: with the path alone,
  // a URL with a query string never matched and never got the detour.
  // Resolved before the detour: afterwards a relative `url` would resolve
  // against the throwaway route.
  const target = resolveUrl(url);
  const needsDetour = target === currentUrl() || reload;
  if (needsDetour) {
    const dummy = `/__dummy_${Math.random().toString(36).slice(2)}`;
    window.history.pushState({}, '', dummy);
    window.dispatchEvent(new PopStateEvent('popstate'));
    // Until the app has actually left the screen. If the second navigation
    // arrives first, the two cancel out and nothing is unmounted.
    if (appHasReacted || unansweredWaits < UNANSWERED_LIMIT) {
      if (await waitForAppReaction(APP_REACTION_TIMEOUT)) appHasReacted = true;
      else unansweredWaits += 1;
    }
    await settle();
  }

  // Then navigate to the target route
  window.history.pushState({}, '', needsDetour ? target : url);
  window.dispatchEvent(new PopStateEvent('popstate'));
  await wait(DELAY);
  await pace();
};
