import { getRequestCounts, getRequestMockRules } from '../commands/mockBridge';

interface DetourRedirectState {
  route: string | null;
}

/**
 * Kept on `window` rather than module scope because `twd-js/bundled` carries its
 * own copy of runner.ts and diagnostics.ts (with `visit` tree-shaken out).
 */
const detourRedirectState = (): DetourRedirectState =>
  typeof window !== 'undefined'
    ? (window.__TWD_DETOUR_REDIRECT__ ??= { route: null })
    : { route: null };

/** Route whose throwaway detour redirected away without changing the DOM, if any. */
export const getDetourRedirect = (): string | null => detourRedirectState().route;

/** Record the route whose throwaway detour redirected away without changing the DOM. */
export const setDetourRedirect = (route: string | null): void => {
  detourRedirectState().route = route;
};

/** Clear the per-test redirected-detour signal before a test runs. */
export const clearDetourRedirect = (): void => {
  detourRedirectState().route = null;
};

/** A snapshot of what TWD observed during a test, captured when the test fails. */
export interface TestDiagnostics {
  /** Path + search at the moment of failure. */
  location: string;
  /** Route whose throwaway detour redirected away with no DOM change, if any. */
  detourRedirected?: string;
  /** Omitted entirely when the test registered no mock rules. */
  mockRules?: {
    registered: number;
    triggered: number;
    untriggered: string[];
  };
}

export const collectDiagnostics = (): TestDiagnostics => {
  const location = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  const detourRedirected = getDetourRedirect();
  const base: TestDiagnostics = {
    location,
    ...(detourRedirected ? { detourRedirected } : {}),
  };
  // `mockRequest` replaces a same-alias rule in place, so aliases are already distinct.
  const aliases = getRequestMockRules().map((rule) => rule.alias);

  if (aliases.length === 0) return base;

  const counts = getRequestCounts();
  const untriggered = aliases.filter((alias) => (counts[alias] ?? 0) === 0);

  return {
    ...base,
    mockRules: {
      registered: aliases.length,
      triggered: aliases.length - untriggered.length,
      untriggered,
    },
  };
};

const WIDTH = 56;
const HEADER = `── TWD diagnostics ${'─'.repeat(WIDTH - 19)}`;
const FOOTER = '─'.repeat(WIDTH);
const LABEL = '            ';
const LIST_CAP = 5;

/**
 * Renders the signal, not the data: a page with fifteen mocks must not produce fifteen lines. The
 * rules that *did* trigger are only interesting as a count — it is the misses that name a bug.
 */
export const formatDiagnostics = (diagnostics: TestDiagnostics): string[] => {
  const lines = [HEADER, `location    ${diagnostics.location}`];
  if (diagnostics.detourRedirected) {
    const route = diagnostics.detourRedirected;
    lines.push(
      `visit       visit("${route}") may have kept the previous screen:`,
      `${LABEL}the app redirects unknown routes, so TWD could`,
      `${LABEL}not unmount it. Add an empty route for tests`,
      `${LABEL}(e.g. /__twd), registered only where TWD runs`,
      `${LABEL}(dev), and visit it before visit("${route}").`,
    );
  }
  const mockRules = diagnostics.mockRules;

  if (mockRules) {
    const { registered, triggered, untriggered } = mockRules;
    const summary = `${triggered}/${registered} triggered`;

    if (untriggered.length === 0) {
      lines.push(`mock rules  ${summary}`);
    } else if (untriggered.length === 1) {
      lines.push(`mock rules  ${summary} — ${untriggered[0]} never requested`);
    } else {
      lines.push(`mock rules  ${summary} — ${untriggered.length} never requested`);
      for (const alias of untriggered.slice(0, LIST_CAP)) lines.push(`${LABEL}✗ ${alias}`);
      const rest = untriggered.length - LIST_CAP;
      if (rest > 0) lines.push(`${LABEL}+${rest} more`);
    }
  }

  lines.push(FOOTER);
  return lines;
};
