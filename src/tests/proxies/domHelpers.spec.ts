import { describe, it, beforeEach, afterEach, vi, expect } from 'vitest';
import * as twd from '../../runner';
import { configureScreenDom } from '../../proxies/screenDom';
import { within, queryByAttribute, queryAllByAttribute, logRoles } from '../../proxies/domHelpers';
import * as publicApi from '../../index';

const runAndGetLogs = async (fn: () => void | Promise<void>) => {
  twd.describe('DOM helpers', () => {
    twd.it('runs', fn);
  });
  const testArray = Array.from(twd.handlers.values());
  testArray[1].status = 'running';
  await testArray[1].handler();
  return testArray[1].logs;
};

const renderDrawer = () => {
  document.body.innerHTML = `
    <div id="root">
      <button>Save</button>
    </div>
    <div role="dialog" aria-label="New task">
      <input formcontrolname="email" />
      <input formcontrolname="name" />
      <input name="name" />
      <button>Save</button>
    </div>
  `;
  return document.querySelector('[role="dialog"]') as HTMLElement;
};

describe('DOM helpers', () => {
  beforeEach(() => {
    twd.clearTests();
    vi.clearAllMocks();
    document.body.innerHTML = '';
  });

  describe('within', () => {
    it('should only query inside the given container', () => {
      const drawer = renderDrawer();
      const button = within(drawer).getByRole('button', { name: 'Save' });
      expect(drawer.contains(button)).toBe(true);
    });

    it('should log the helper call and each query in the sidebar', async () => {
      const drawer = renderDrawer();
      const logs = await runAndGetLogs(() => {
        within(drawer).getByRole('button', { name: 'Save' });
      });
      expect(logs).toContainEqual('helper: within(<div>) called');
      expect(logs).toContainEqual('query: getByRole("button")');
    });

    it('should support async findBy queries', async () => {
      const drawer = renderDrawer();
      const button = await within(drawer).findByText('Save');
      expect(drawer.contains(button)).toBe(true);
    });

    describe('with a custom testIdAttribute', () => {
      afterEach(() => {
        configureScreenDom({ testIdAttribute: 'data-testid' });
      });

      it('should respect configureScreenDom', () => {
        configureScreenDom({ testIdAttribute: 'data-qa' });
        document.body.innerHTML = '<section><span data-qa="total">42</span></section>';
        const section = document.querySelector('section') as HTMLElement;
        expect(within(section).getByTestId('total')).toHaveTextContent('42');
      });
    });
  });

  describe('queryByAttribute', () => {
    it('should find an element by any attribute inside a container', () => {
      const drawer = renderDrawer();
      const email = queryByAttribute('formcontrolname', drawer, 'email');
      expect(email).toHaveAttribute('formcontrolname', 'email');
    });

    it('should return null when nothing matches', () => {
      const drawer = renderDrawer();
      expect(queryByAttribute('formcontrolname', drawer, 'phone')).toBeNull();
    });

    it('should log the query in the sidebar', async () => {
      const drawer = renderDrawer();
      const logs = await runAndGetLogs(() => {
        queryByAttribute('formcontrolname', drawer, 'email');
      });
      expect(logs).toContainEqual('query: queryByAttribute("formcontrolname")');
    });
  });

  describe('queryAllByAttribute', () => {
    it('should return every match inside a container', () => {
      const drawer = renderDrawer();
      expect(queryAllByAttribute('formcontrolname', drawer, /.+/)).toHaveLength(2);
    });

    it('should log the query in the sidebar', async () => {
      const drawer = renderDrawer();
      const logs = await runAndGetLogs(() => {
        queryAllByAttribute('name', drawer, 'name');
      });
      expect(logs).toContainEqual('query: queryAllByAttribute("name")');
    });
  });

  describe('logRoles', () => {
    it('should print the roles of a container and log the call', async () => {
      const drawer = renderDrawer();
      const consoleLog = vi.spyOn(console, 'log').mockImplementation(() => {});
      const logs = await runAndGetLogs(() => {
        logRoles(drawer);
      });
      expect(consoleLog).toHaveBeenCalled();
      expect(consoleLog.mock.calls.flat().join('\n')).toContain('button');
      expect(logs).toContainEqual('debug: logRoles called');
      consoleLog.mockRestore();
    });
  });

  describe('public API', () => {
    it('should export the helpers from twd-js', () => {
      expect(publicApi.within).toBe(within);
      expect(publicApi.queryByAttribute).toBe(queryByAttribute);
      expect(publicApi.queryAllByAttribute).toBe(queryAllByAttribute);
      expect(publicApi.logRoles).toBe(logRoles);
    });
  });
});
