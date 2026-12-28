import { beforeEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'fs';
import { twd, type TwdPluginOptions } from '../../plugin/twd';

vi.mock('fs', async (importOriginal) => {
  const actual = await importOriginal<typeof import('fs')>();
  const mocked = { ...actual, readFileSync: vi.fn() };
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
    { middlewares: { use: (route: string, handler: Middleware) => routes.set(route, handler) } },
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
