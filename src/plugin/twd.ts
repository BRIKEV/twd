import { existsSync } from 'fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { join, relative } from 'path';
import { init, parse } from 'es-module-lexer';
import type { Plugin, ResolvedConfig, ViteDevServer } from 'vite';
import { TWD_VERSION } from '../constants/version';
import { readMockServiceWorker } from '../mockServiceWorkerFile';
import type { TWDTheme } from '../ui/utils/theme';

/**
 * Options for the TWD Vite plugin.
 */
export interface TwdPluginOptions {
  /**
   * Glob pattern used to discover TWD test files via `import.meta.glob`.
   * @default "/**\/*.twd.test.ts"
   */
  testFilePattern?: string;
  /**
   * Whether the TWD sidebar starts open.
   * @default true
   */
  open?: boolean;
  /**
   * Side of the viewport the sidebar is anchored to.
   * @default "left"
   */
  position?: 'left' | 'right';
  /**
   * Whether to register the Mock Service Worker for request mocking.
   * @default true
   */
  serviceWorker?: boolean;
  /**
   * URL of the Mock Service Worker script served by the app.
   * @default "/mock-sw.js"
   */
  serviceWorkerUrl?: string;
  /**
   * Optional theme overrides for the sidebar UI.
   */
  theme?: Partial<TWDTheme>;
  /**
   * Whether to show the search input in the sidebar.
   */
  search?: boolean;
  /**
   * Whether to show the execution speed selector in the sidebar.
   */
  pace?: boolean;
  /**
   * Whether to show the mock rules button in the sidebar.
   * @default false
   */
  mockRules?: boolean;
  /**
   * CSS selector for the host element used to mount the sidebar.
   */
  rootSelector?: string;
  /**
   * Named viewports tests can target with `it('...', { viewport: 'mobile' }, fn)`.
   * Optional: without it every test runs at every width.
   * @example { mobile: { maxWidth: 767 }, desktop: { minWidth: 1024 } }
   */
  viewports?: Record<string, { minWidth?: number; maxWidth?: number }>;
  /**
   * Viewport given to tests that declare none, e.g. `'desktop'` for a
   * desktop-first project. Must be one of `viewports`.
   */
  defaultViewport?: string;
}

const VIRTUAL_ID = 'virtual:twd/init';
const RESOLVED_VIRTUAL_ID = `\0${VIRTUAL_ID}`;
const DEFAULT_PATTERN = '/**/*.twd.test.ts';

const DEFAULT_INIT_OPTIONS = {
  open: true,
  position: 'left',
  serviceWorker: true,
  serviceWorkerUrl: '/mock-sw.js',
} as const;

/**
 * Entries Vite's dependency scanner cannot reach on its own.
 *
 * The scanner follows imports from real files. `twd-js/bundled` is imported by
 * the virtual module, which it does not enter, and `twd-js` / `twd-js/runner`
 * are imported by the test files, which are only reachable through that same
 * virtual module's `import.meta.glob`. So nothing here is discovered until the
 * browser asks for it — mid-page-load — and each discovery forces a full
 * reload. In a normal dev session that is an invisible flicker; under a
 * headless runner the page reloads out from under the run, which surfaces as a
 * missing `#twd-sidebar-root` and points at the wrong thing entirely.
 *
 * Empty `node_modules/.vite` is the trigger, so it is every CI run and no warm
 * dev machine.
 */
const SCANNER_BLIND_SPOTS = ['twd-js', 'twd-js/bundled', 'twd-js/runner'];

/**
 * Where the plugin serves the app's lazy entries, under the resolved `base`.
 * The path and the `{ entries: string[] }` response are a contract with
 * twd-cli, which warms those modules up before a run.
 */
const LAZY_ENTRIES_PATH = '__twd/lazy-entries';

const withoutQuery = (id: string) => id.split('?')[0];
const hasQuery = (id: string) => id.includes('?');
const isDependency = (file: string) => file.includes('/node_modules/');
const toPosix = (file: string) => file.split('\\').join('/');

/**
 * The constant specifiers of a module's dynamic `import()` calls. Code the
 * lexer cannot parse yields none: a warm-up list is not worth a failed
 * transform.
 */
async function findDynamicImports(code: string): Promise<string[]> {
  await init();
  try {
    const [imports] = parse(code);
    return imports.flatMap(({ type, specifier }) =>
      type === 'dynamic' && specifier ? [specifier] : [],
    );
  } catch {
    return [];
  }
}

/**
 * Vite plugin that auto-wires TWD into a dev server.
 * It exposes a virtual module that calls `initTWD` with a glob of test files
 * and injects a `<script type="module">` tag into `index.html` via
 * `transformIndexHtml`, so apps don't need a manual TWD entry point.
 *
 * This plugin only runs in development mode (serve) and does not affect Vitest test runs.
 *
 * @param options - Configuration options for the plugin
 * @example
 * ```ts
 * import { twd } from 'twd-js/vite-plugin';
 *
 * export default defineConfig({
 *   plugins: [
 *     // ... other plugins
 *     twd(),
 *   ],
 * });
 * ```
 * @example
 * ```ts
 * // Custom options
 * twd({
 *   testFilePattern: '/src/**\/*.twd.test.tsx',
 *   position: 'right',
 *   open: false,
 * })
 * ```
 * @example
 * ```ts
 * // Disable the Mock Service Worker (e.g. when the project doesn't use request mocking)
 * twd({
 *   serviceWorker: false,
 * })
 *
 * // Or point to a custom service worker path
 * twd({
 *   serviceWorkerUrl: '/custom/mock-sw.js',
 * })
 * ```
 */
export function twd(options: TwdPluginOptions = {}): Plugin {
  const { testFilePattern = DEFAULT_PATTERN, ...userInitOptions } = options;
  // Track whether the user explicitly set serviceWorkerUrl so we don't
  // double-prefix when applying the resolved Vite base path.
  const userSetServiceWorkerUrl = userInitOptions.serviceWorkerUrl !== undefined;
  const initOptions = { ...DEFAULT_INIT_OPTIONS, ...userInitOptions };

  // Captured from configResolved. Vite normalizes this to start and end
  // with "/" (default "/"). Used to prefix dev-server-relative URLs so
  // the plugin works under non-root `base` configs (e.g. "/platform-admin/").
  let resolvedBase = '/';
  // Set in configResolved; Vite always resolves a root.
  let resolvedRoot = '';
  let resolvedConfig: ResolvedConfig;

  // The app's lazy entries, by the module that imports them. A module that
  // is transformed again replaces its own set, so an edit that removes a lazy
  // import removes its entry.
  const lazyEntriesByImporter = new Map<string, Set<string>>();

  // The URL the browser imports a file from: under `base`, relative to the
  // root, or through /@fs/ for a file outside it.
  const toBrowserUrl = (file: string) =>
    file.startsWith(`${resolvedRoot}/`)
      ? `${resolvedBase}${file.slice(resolvedRoot.length + 1)}`
      : `${resolvedBase}@fs${file.startsWith('/') ? '' : '/'}${file}`;

  return {
    name: 'twd',
    apply: 'serve',
    config() {
      // Merged into the user's own config by Vite, so their `include` survives.
      return { optimizeDeps: { include: [...SCANNER_BLIND_SPOTS] } };
    },
    configResolved(config: ResolvedConfig) {
      resolvedConfig = config;
      resolvedBase = config.base;
      if (config.root) resolvedRoot = toPosix(config.root).replace(/\/$/, '');
      // If the user didn't override serviceWorkerUrl, prefix the default
      // with the resolved base so the SW resolves under non-root deployments.
      if (!userSetServiceWorkerUrl && resolvedBase !== '/') {
        const trimmed = DEFAULT_INIT_OPTIONS.serviceWorkerUrl.replace(/^\//, '');
        initOptions.serviceWorkerUrl = `${resolvedBase}${trimmed}`;
      }
    },
    resolveId(id) {
      if (id === VIRTUAL_ID) {
        return RESOLVED_VIRTUAL_ID;
      }
      return null;
    },
    load(id) {
      if (id !== RESOLVED_VIRTUAL_ID) return null;
      const patternLiteral = JSON.stringify(testFilePattern);
      const optionsLiteral = JSON.stringify(initOptions);
      return [
        `import { initTWD } from 'twd-js/bundled';`,
        `const tests = import.meta.glob(${patternLiteral});`,
        `initTWD(tests, ${optionsLiteral});`,
      ].join('\n');
    },
    // Every transformed module is scanned for dynamic import() calls: those
    // are the app's lazy screens, the ones a dev server compiles on a test's
    // first visit. Vite's module graph cannot say which imports are dynamic
    // (`staticImportedUrls` holds both kinds), so the code is read instead.
    // `post` because the code must be JavaScript by the time it is scanned.
    transform: {
      order: 'post',
      async handler(code, id) {
        // The virtual module's dynamic imports are the test files, and
        // importing one again would register its tests twice.
        if (id === RESOLVED_VIRTUAL_ID) return null;
        const importer = toPosix(withoutQuery(id));
        if (isDependency(importer)) return null;
        if (!code.includes('import(')) {
          lazyEntriesByImporter.delete(importer);
          return null;
        }

        const entries = new Set<string>();
        for (const specifier of await findDynamicImports(code)) {
          const resolved = await this.resolve(specifier, id);
          if (!resolved || hasQuery(resolved.id) || resolved.id.startsWith('\0')) continue;
          const target = toPosix(resolved.id);
          if (!isDependency(target)) entries.add(toBrowserUrl(target));
        }
        lazyEntriesByImporter.set(importer, entries);
        return null;
      },
    },
    configureServer(server: ViteDevServer) {
      const route = `${resolvedBase}${LAZY_ENTRIES_PATH}`;
      server.middlewares.use(route, (_request: IncomingMessage, response: ServerResponse) => {
        const entries = new Set<string>();
        lazyEntriesByImporter.forEach((ofImporter) =>
          ofImporter.forEach((entry) => entries.add(entry)),
        );
        response.setHeader('Content-Type', 'application/json');
        response.setHeader('Cache-Control', 'no-store');
        response.end(JSON.stringify({ entries: [...entries].sort() }));
      });

      if (initOptions.serviceWorker === false) return;
      // Runs before Vite serves `public/`, so an old copy there never wins.
      const workerUrl = initOptions.serviceWorkerUrl ?? DEFAULT_INIT_OPTIONS.serviceWorkerUrl;
      server.middlewares.use(workerUrl, (_request: IncomingMessage, response: ServerResponse) => {
        response.setHeader('Content-Type', 'text/javascript');
        response.setHeader('Cache-Control', 'no-cache');
        response.end(readMockServiceWorker());
      });

      // Printed with Vite's own URLs, because Vite clears the screen before them.
      const printUrls = server.printUrls.bind(server);
      server.printUrls = () => {
        printUrls();
        const { logger, publicDir, root } = resolvedConfig;
        const print = (message: string) => logger.info(`  ➜  TWD:     ${message}`);

        print(`mocking worker at ${workerUrl} (dev only, v${TWD_VERSION})`);

        // An empty publicDir means that the project has none.
        if (!publicDir) return;
        const pathInPublic = workerUrl.startsWith(resolvedBase)
          ? workerUrl.slice(resolvedBase.length)
          : workerUrl;
        const copy = join(publicDir, pathInPublic);
        if (existsSync(copy)) {
          print(`${toPosix(relative(root, copy))} is not used, you can delete it`);
        }
      };
    },
    transformIndexHtml() {
      return [
        {
          tag: 'script',
          attrs: { type: 'module', src: `${resolvedBase}@id/${VIRTUAL_ID}` },
          injectTo: 'head' as const,
        },
      ];
    },
  };
}
