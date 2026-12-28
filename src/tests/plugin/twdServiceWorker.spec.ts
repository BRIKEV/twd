import { beforeEach, describe, expect, it, vi } from 'vitest';
import { existsSync, readFileSync } from 'fs';
import { TWD_VERSION } from '../../constants/version';
import { twd, type TwdPluginOptions } from '../../plugin/twd';

vi.mock('fs', async (importOriginal) => {
  const actual = await importOriginal<typeof import('fs')>();
  const mocked = { ...actual, existsSync: vi.fn(), readFileSync: vi.fn() };
  return { ...mocked, default: mocked };
});

const WORKER_CODE = '// the installed worker';

type Response = {
  setHeader: (name: string, value: string) => void;
  end: (body: string) => void;
};
type Middleware = (request: unknown, response: Response) => void;

/** Starts the plugin on a fake dev server and returns a way to request a URL. */
const startServer = (options: TwdPluginOptions = {}, base = '/') => {
  const plugin = twd(options);
  (plugin.configResolved as (config: unknown) => void).call({}, { base, root: '/app' });

  const routes = new Map<string, Middleware>();
  (plugin.configureServer as (server: unknown) => void).call(
    {},
    {
      middlewares: { use: (route: string, handler: Middleware) => routes.set(route, handler) },
      printUrls: () => {},
    },
  );

  return (url: string) => {
    const handler = routes.get(url);
    if (!handler) return null;
    const headers: Record<string, string> = {};
    let body = '';
    handler(
      {},
      {
        setHeader: (name, value) => {
          headers[name] = value;
        },
        end: (text) => {
          body = text;
        },
      },
    );
    return { headers, body };
  };
};

describe('twd vite plugin: mock service worker', () => {
  beforeEach(() => {
    vi.mocked(readFileSync).mockReset().mockReturnValue(WORKER_CODE);
  });

  it('serves the installed worker at /mock-sw.js', () => {
    const request = startServer();
    expect(request('/mock-sw.js')?.body).toBe(WORKER_CODE);
  });

  it('serves it as JavaScript that the browser always revalidates', () => {
    const request = startServer();
    expect(request('/mock-sw.js')?.headers).toEqual({
      'Content-Type': 'text/javascript',
      'Cache-Control': 'no-cache',
    });
  });

  it('serves it under a non-root base', () => {
    const request = startServer({}, '/admin/');
    expect(request('/admin/mock-sw.js')?.body).toBe(WORKER_CODE);
    expect(request('/mock-sw.js')).toBeNull();
  });

  it('serves it at a custom serviceWorkerUrl', () => {
    const request = startServer({ serviceWorkerUrl: '/custom-sw.js' });
    expect(request('/custom-sw.js')?.body).toBe(WORKER_CODE);
    expect(request('/mock-sw.js')).toBeNull();
  });

  it('serves nothing with serviceWorker: false', () => {
    const request = startServer({ serviceWorker: false });
    expect(request('/mock-sw.js')).toBeNull();
  });
});

describe('twd vite plugin: terminal messages', () => {
  /** Starts the plugin and returns what the terminal shows, Vite's URLs included. */
  const printedBy = (
    options: TwdPluginOptions = {},
    { base = '/', publicDir = '/app/public' } = {},
  ) => {
    const lines: string[] = [];
    const logger = { info: (line: string) => lines.push(line) };
    const server = {
      middlewares: { use: () => {} },
      printUrls: () => lines.push('vite urls'),
    };
    const plugin = twd(options);
    (plugin.configResolved as (config: unknown) => void).call(
      {},
      { base, root: '/app', publicDir, logger },
    );
    (plugin.configureServer as (server: unknown) => void).call({}, server);
    server.printUrls();
    return lines;
  };

  const workerLine = (url: string) =>
    `  ➜  TWD:     mocking worker at ${url} (dev only, v${TWD_VERSION})`;

  beforeEach(() => {
    vi.mocked(existsSync).mockReset().mockReturnValue(false);
  });

  it('says where the worker is, after the URLs of Vite', () => {
    expect(printedBy()).toEqual(['vite urls', workerLine('/mock-sw.js')]);
  });

  it('shows the URL with the base', () => {
    expect(printedBy({}, { base: '/admin/' })).toContain(workerLine('/admin/mock-sw.js'));
  });

  it('says that a copy in public/ is not used', () => {
    vi.mocked(existsSync).mockImplementation((file) => file === '/app/public/mock-sw.js');
    const notice = '  ➜  TWD:     public/mock-sw.js is not used, you can delete it';

    expect(printedBy()).toEqual(['vite urls', workerLine('/mock-sw.js'), notice]);
    // The base is part of the URL, not of the path on disk.
    expect(printedBy({}, { base: '/admin/' })).toContain(notice);
  });

  it('looks for the copy at a custom serviceWorkerUrl', () => {
    vi.mocked(existsSync).mockImplementation((file) => file === '/app/static/sw/custom.js');

    expect(
      printedBy({ serviceWorkerUrl: '/sw/custom.js' }, { publicDir: '/app/static' }),
    ).toContain('  ➜  TWD:     static/sw/custom.js is not used, you can delete it');
  });

  it('looks for no copy when the project has no public dir', () => {
    // Vite resolves `publicDir: false` to an empty string.
    vi.mocked(existsSync).mockReturnValue(true);
    expect(printedBy({}, { publicDir: '' })).toEqual(['vite urls', workerLine('/mock-sw.js')]);
  });

  it('says nothing with serviceWorker: false', () => {
    vi.mocked(existsSync).mockReturnValue(true);
    expect(printedBy({ serviceWorker: false })).toEqual(['vite urls']);
  });
});
