import { describe, expect, it } from 'vitest';
import { twd } from '../../plugin/twd';

describe('twd vite plugin', () => {
  it('returns a plugin named "twd"', () => {
    const plugin = twd();
    expect(plugin.name).toBe('twd');
  });

  it('only applies in serve (dev) mode', () => {
    const plugin = twd();
    expect(plugin.apply).toBe('serve');
  });

  describe('dependency pre-bundling', () => {
    const getOptimizeDeps = () => {
      const plugin = twd();
      const config = plugin.config as () => { optimizeDeps: { include: string[] } };
      return config.call({}).optimizeDeps;
    };

    it('pre-bundles the entries the scanner cannot reach', () => {
      // twd-js/bundled is imported by the virtual module and twd-js /
      // twd-js/runner by the test files behind its import.meta.glob, so Vite
      // discovers them mid-page-load and full-reloads for each one. That reload
      // is what breaks a headless run.
      expect(getOptimizeDeps().include).toEqual(['twd-js', 'twd-js/bundled', 'twd-js/runner']);
    });

    it('returns a fresh array each call, so one config cannot mutate another', () => {
      const first = getOptimizeDeps().include;
      first.push('mutated');
      expect(getOptimizeDeps().include).not.toContain('mutated');
    });
  });

  describe('virtual module', () => {
    it('resolves "virtual:twd/init" to the prefixed virtual id', () => {
      const plugin = twd();
      const resolveId = plugin.resolveId as (id: string) => string | null;
      expect(resolveId.call({}, 'virtual:twd/init')).toBe('\0virtual:twd/init');
    });

    it('does not resolve unrelated ids', () => {
      const plugin = twd();
      const resolveId = plugin.resolveId as (id: string) => string | null;
      expect(resolveId.call({}, 'something-else')).toBeNull();
    });

    it('loads the virtual module with default options', () => {
      const plugin = twd();
      const load = plugin.load as (id: string) => string | null;
      const code = load.call({}, '\0virtual:twd/init');
      expect(code).not.toBeNull();
      expect(code).toContain(`import { initTWD } from 'twd-js/bundled'`);
      expect(code).toContain(`import.meta.glob("/**/*.twd.test.ts")`);
      expect(code).toContain(`initTWD(tests, {`);
      expect(code).toContain(`"open":true`);
      expect(code).toContain(`"position":"left"`);
      expect(code).toContain(`"serviceWorker":true`);
      expect(code).toContain(`"serviceWorkerUrl":"/mock-sw.js"`);
    });

    it('does not load unrelated ids', () => {
      const plugin = twd();
      const load = plugin.load as (id: string) => string | null;
      expect(load.call({}, 'something-else')).toBeNull();
    });

    it('inlines a custom testFilePattern into the glob call', () => {
      const plugin = twd({ testFilePattern: '/src/**/*.twd.test.{ts,tsx}' });
      const load = plugin.load as (id: string) => string | null;
      const code = load.call({}, '\0virtual:twd/init');
      expect(code).toContain(`import.meta.glob("/src/**/*.twd.test.{ts,tsx}")`);
    });

    it('serializes custom init options into initTWD args', () => {
      const plugin = twd({
        position: 'right',
        search: true,
        pace: true,
        mockRules: true,
        theme: { primary: '#ff0000' },
        rootSelector: '#my-app',
      });
      const load = plugin.load as (id: string) => string | null;
      const code = load.call({}, '\0virtual:twd/init');
      expect(code).toContain(`"position":"right"`);
      expect(code).toContain(`"search":true`);
      expect(code).toContain(`"pace":true`);
      expect(code).toContain(`"mockRules":true`);
      expect(code).toContain(`"theme":{"primary":"#ff0000"}`);
      expect(code).toContain(`"rootSelector":"#my-app"`);
    });

    it('serializes viewports and defaultViewport into initTWD args', () => {
      const plugin = twd({
        viewports: { mobile: { maxWidth: 767 }, desktop: { minWidth: 1024 } },
        defaultViewport: 'desktop',
      });
      const load = plugin.load as (id: string) => string | null;
      const code = load.call({}, '\0virtual:twd/init');
      expect(code).toContain(`"viewports":{"mobile":{"maxWidth":767},"desktop":{"minWidth":1024}}`);
      expect(code).toContain(`"defaultViewport":"desktop"`);
    });

    it('omits testFilePattern from the inlined initTWD options', () => {
      const plugin = twd({ testFilePattern: '/src/**/*.twd.test.ts' });
      const load = plugin.load as (id: string) => string | null;
      const code = load.call({}, '\0virtual:twd/init');
      expect(code).not.toContain(`"testFilePattern"`);
    });
  });

  describe('transformIndexHtml', () => {
    it('injects a script tag pointing at the virtual module', () => {
      const plugin = twd();
      const transform = plugin.transformIndexHtml as () => unknown;
      const result = transform.call({});
      expect(result).toEqual([
        {
          tag: 'script',
          attrs: { type: 'module', src: '/@id/virtual:twd/init' },
          injectTo: 'head',
        },
      ]);
    });

    it('prefixes the script src with a non-root resolved base', () => {
      const plugin = twd();
      const configResolved = plugin.configResolved as (config: { base: string }) => void;
      configResolved.call({}, { base: '/platform-admin/' });
      const transform = plugin.transformIndexHtml as () => unknown;
      const result = transform.call({});
      expect(result).toEqual([
        {
          tag: 'script',
          attrs: { type: 'module', src: '/platform-admin/@id/virtual:twd/init' },
          injectTo: 'head',
        },
      ]);
    });
  });

  describe('base path handling for serviceWorkerUrl', () => {
    it('prefixes the default serviceWorkerUrl with a non-root base', () => {
      const plugin = twd();
      const configResolved = plugin.configResolved as (config: { base: string }) => void;
      configResolved.call({}, { base: '/platform-admin/' });
      const load = plugin.load as (id: string) => string | null;
      const code = load.call({}, '\0virtual:twd/init');
      expect(code).toContain(`"serviceWorkerUrl":"/platform-admin/mock-sw.js"`);
    });

    it('leaves the default serviceWorkerUrl unchanged when base is "/"', () => {
      const plugin = twd();
      const configResolved = plugin.configResolved as (config: { base: string }) => void;
      configResolved.call({}, { base: '/' });
      const load = plugin.load as (id: string) => string | null;
      const code = load.call({}, '\0virtual:twd/init');
      expect(code).toContain(`"serviceWorkerUrl":"/mock-sw.js"`);
    });

    it('preserves a user-supplied serviceWorkerUrl regardless of base', () => {
      const plugin = twd({ serviceWorkerUrl: '/custom/path/mock-sw.js' });
      const configResolved = plugin.configResolved as (config: { base: string }) => void;
      configResolved.call({}, { base: '/platform-admin/' });
      const load = plugin.load as (id: string) => string | null;
      const code = load.call({}, '\0virtual:twd/init');
      // Not double-prefixed — user-supplied value wins.
      expect(code).toContain(`"serviceWorkerUrl":"/custom/path/mock-sw.js"`);
      expect(code).not.toContain(`/platform-admin/custom`);
    });
  });
});

describe('twd vite plugin: lazy entries', () => {
  const root = '/project';

  type TransformHandler = (
    this: { resolve: (specifier: string, importer: string) => Promise<{ id: string } | null> },
    code: string,
    id: string,
  ) => Promise<null>;
  type Middleware = (
    request: unknown,
    response: { setHeader: (name: string, value: string) => void; end: (body: string) => void },
  ) => void;

  // Resolves the way Vite would for this fake project: aliases, relative paths and bare packages.
  const resolveId = (specifier: string, importer: string): string | null => {
    if (specifier.startsWith('@orders/')) {
      return `${root}/src/features/orders/${specifier.slice('@orders/'.length)}.tsx`;
    }
    if (specifier.startsWith('./')) {
      const folder = importer.slice(0, importer.lastIndexOf('/'));
      return `${folder}/${specifier.slice(2)}`;
    }
    if (specifier.startsWith('/outside/')) return specifier;
    if (specifier === 'missing') return null;
    return `${root}/node_modules/${specifier}/index.js`;
  };
  const resolve = (specifier: string, importer: string) => {
    const id = resolveId(specifier, importer);
    return Promise.resolve(id === null ? null : { id });
  };

  const setup = (base = '/') => {
    const plugin = twd();
    (plugin.configResolved as (config: unknown) => void).call({}, { base, root });

    const routes = new Map<string, Middleware>();
    (plugin.configureServer as (server: unknown) => void).call(
      {},
      {
        middlewares: { use: (route: string, handler: Middleware) => routes.set(route, handler) },
        printUrls: () => {},
      },
    );

    const transform = plugin.transform as { order: string; handler: TransformHandler };
    const scan = (code: string, id: string) => transform.handler.call({ resolve }, code, id);
    const request = (route = `${base}__twd/lazy-entries`) => {
      const headers: Record<string, string> = {};
      let body = '';
      routes.get(route)?.(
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
      return { headers, body: JSON.parse(body) as { entries: string[] } };
    };

    return { transform, scan, request, routes };
  };

  it('scans modules after every other transform, so the code is JavaScript', () => {
    expect(setup().transform.order).toBe('post');
  });

  it('serves an empty list before any module has a dynamic import', () => {
    const { request } = setup();

    expect(request().body).toEqual({ entries: [] });
  });

  it('lists the target of a dynamic import as a URL the browser can import', async () => {
    const { scan, request } = setup();

    await scan(
      `const Orders = lazy(() => import('./orders.tsx'));`,
      `${root}/src/pages/routes.tsx`,
    );

    expect(request().body.entries).toEqual(['/src/pages/orders.tsx']);
  });

  it('resolves the specifier the way Vite does, aliases included', async () => {
    const { scan, request } = setup();

    await scan(
      `const Tab = lazy(() => import('@orders/presentation/tab-orders'));`,
      `${root}/src/pages/customer-detail.tsx`,
    );

    expect(request().body.entries).toEqual(['/src/features/orders/presentation/tab-orders.tsx']);
  });

  it('ignores static imports', async () => {
    const { scan, request } = setup();

    await scan(
      `import Home from './home.tsx';\nconst Orders = () => import('./orders.tsx');`,
      `${root}/src/pages/routes.tsx`,
    );

    expect(request().body.entries).toEqual(['/src/pages/orders.tsx']);
  });

  it('returns the entries of every module sorted and without duplicates', async () => {
    const { scan, request } = setup();

    await scan(`import('./b.tsx'); import('./a.tsx');`, `${root}/src/pages/one.tsx`);
    await scan(`import('./a.tsx');`, `${root}/src/pages/two.tsx`);

    expect(request().body.entries).toEqual(['/src/pages/a.tsx', '/src/pages/b.tsx']);
  });

  it('replaces the entries of a module when it is transformed again', async () => {
    const { scan, request } = setup();
    const importer = `${root}/src/pages/routes.tsx`;

    await scan(`import('./a.tsx'); import('./b.tsx');`, importer);
    await scan(`import('./b.tsx');`, importer);

    expect(request().body.entries).toEqual(['/src/pages/b.tsx']);
  });

  it('does not scan the virtual module, whose dynamic imports are the test files', async () => {
    const { scan, request } = setup();

    await scan(
      `const tests = { '/src/a.twd.test.ts': () => import('./a.twd.test.ts') };`,
      '\0virtual:twd/init',
    );

    expect(request().body.entries).toEqual([]);
  });

  it('ignores dependencies, as importers and as targets', async () => {
    const { scan, request } = setup();

    await scan(`import('./chunk.js');`, `${root}/node_modules/some-lib/index.js`);
    await scan(`import('pdfjs-dist');`, `${root}/src/pages/routes.tsx`);

    expect(request().body.entries).toEqual([]);
  });

  it('ignores imports with a query, non-constant specifiers and unresolved ones', async () => {
    const { scan, request } = setup();

    await scan(
      `import('./worker.ts?worker'); import(name); import('missing');`,
      `${root}/src/pages/routes.tsx`,
    );

    expect(request().body.entries).toEqual([]);
  });

  it('drops the query of the importing module id', async () => {
    const { scan, request } = setup();

    await scan(`import('./orders.tsx');`, `${root}/src/pages/routes.tsx?v=abc`);

    expect(request().body.entries).toEqual(['/src/pages/orders.tsx']);
  });

  it('skips a module it cannot parse instead of failing the transform', async () => {
    const { scan, request } = setup();

    const unterminated = `import('./a.tsx'); const text = 'never closed`;

    await expect(scan(unterminated, `${root}/src/broken.tsx`)).resolves.toBeNull();
    expect(request().body.entries).toEqual([]);
  });

  it('never changes the code', async () => {
    const { scan } = setup();

    await expect(scan(`import('./a.tsx');`, `${root}/src/pages/routes.tsx`)).resolves.toBeNull();
  });

  it('prefixes entries and the endpoint with a non-root base', async () => {
    const { scan, request, routes } = setup('/admin/');

    await scan(`import('./orders.tsx');`, `${root}/src/pages/routes.tsx`);

    expect([...routes.keys()]).toEqual(['/admin/__twd/lazy-entries', '/admin/mock-sw.js']);
    expect(request('/admin/__twd/lazy-entries').body.entries).toEqual([
      '/admin/src/pages/orders.tsx',
    ]);
  });

  it('serves a file outside the project root through /@fs/', async () => {
    const { scan, request } = setup();

    await scan(`import('/outside/shared/panel.tsx');`, `${root}/src/pages/routes.tsx`);

    expect(request().body.entries).toEqual(['/@fs/outside/shared/panel.tsx']);
  });

  it('responds with JSON that is never cached', () => {
    const { headers } = setup().request();

    expect(headers['Content-Type']).toBe('application/json');
    expect(headers['Cache-Control']).toBe('no-store');
  });
});
