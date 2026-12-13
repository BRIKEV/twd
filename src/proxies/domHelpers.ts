import { within as tlWithin, queryHelpers, logRoles as tlLogRoles } from '@testing-library/dom';
import { log } from '../utils/log';
import { domMessage } from './domMessage';

type Within = typeof tlWithin;

/**
 * within - Scope Testing Library queries to a container element.
 *
 * Use it to query inside a dialog, drawer or any section found with
 * `screenDom` / `screenDomGlobal`. Every query is logged in the sidebar,
 * and settings applied with `configureScreenDom` are respected.
 *
 * Example:
 * ```ts
 * const drawer = await screenDomGlobal.findByRole('dialog', { name: 'New task' });
 * await userEvent.click(within(drawer).getByRole('button', { name: 'Save' }));
 * ```
 */
export const within = ((container: HTMLElement, ...rest: unknown[]) => {
  log(domMessage('within', 'within', [container]));
  const scoped = (tlWithin as (...args: unknown[]) => Record<string, unknown>)(container, ...rest);
  return new Proxy(scoped, {
    get(target, prop, receiver) {
      const orig = Reflect.get(target, prop, receiver);
      if (typeof orig !== 'function') return orig;
      return (...args: unknown[]) => {
        const result = orig(...args);
        log(domMessage('within', prop, args));
        return result;
      };
    },
  });
}) as Within;

/**
 * queryByAttribute - Find a single element inside a container by any attribute.
 *
 * For apps without accessible roles, labels or test ids: query by an attribute
 * the app already has (for example `formcontrolname`, `name` or `data-qa`).
 *
 * Example:
 * ```ts
 * const email = queryByAttribute('formcontrolname', drawer, 'email');
 * ```
 */
export const queryByAttribute: typeof queryHelpers.queryByAttribute = (...args) => {
  const result = queryHelpers.queryByAttribute(...args);
  log(domMessage('dom', 'queryByAttribute', args));
  return result;
};

/**
 * queryAllByAttribute - Find every element inside a container by any attribute.
 */
export const queryAllByAttribute: typeof queryHelpers.queryAllByAttribute = (...args) => {
  const result = queryHelpers.queryAllByAttribute(...args);
  log(domMessage('dom', 'queryAllByAttribute', args));
  return result;
};

/**
 * logRoles - Print the roles and accessible names a container exposes.
 *
 * Use it to see which `getByRole` queries are available before picking a
 * selector, especially in apps with poor accessibility.
 */
export const logRoles: typeof tlLogRoles = (...args) => {
  log(domMessage('dom', 'logRoles', args));
  return tlLogRoles(...args);
};
