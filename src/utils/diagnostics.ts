import { getRequestCounts, getRequestMockRules } from '../commands/mockBridge';

/** A snapshot of what TWD observed during a test, captured when the test fails. */
export interface TestDiagnostics {
  /** Path + search at the moment of failure. */
  location: string;
  /** Whether the service worker controlled the page when diagnostics were collected. */
  serviceWorker?: 'controlled' | 'uncontrolled' | 'unsupported';
  /** Omitted entirely when the test registered no mock rules. */
  mockRules?: {
    registered: number;
    triggered: number;
    untriggered: string[];
    /** Aliases registered after `initRequestMocking` started but before a worker controlled the page. */
    uncontrolled?: string[];
  };
}

const getServiceWorkerState = (): TestDiagnostics['serviceWorker'] => {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return 'unsupported';
  return navigator.serviceWorker?.controller ? 'controlled' : 'uncontrolled';
};

export const collectDiagnostics = (): TestDiagnostics => {
  const location = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  const serviceWorker = getServiceWorkerState();
  // `mockRequest` replaces a same-alias rule in place, so aliases are already distinct.
  const registeredRules = getRequestMockRules();
  const aliases = registeredRules.map((rule) => rule.alias);

  if (aliases.length === 0) return { location, serviceWorker };

  const counts = getRequestCounts();
  const untriggered = aliases.filter((alias) => (counts[alias] ?? 0) === 0);
  const uncontrolled = registeredRules
    .filter((rule) => rule.registeredWithoutController)
    .map((rule) => rule.alias);

  return {
    location,
    serviceWorker,
    mockRules: {
      registered: aliases.length,
      triggered: aliases.length - untriggered.length,
      untriggered,
      ...(uncontrolled.length > 0 ? { uncontrolled } : {}),
    },
  };
};

const WIDTH = 56;
const HEADER = `── TWD diagnostics ${'─'.repeat(WIDTH - 19)}`;
const FOOTER = '─'.repeat(WIDTH);
const LABEL = '            ';
const LIST_CAP = 5;

const WORKER_LABELS: Record<NonNullable<TestDiagnostics['serviceWorker']>, string> = {
  controlled: 'controlled',
  uncontrolled: 'no service worker controlling the page',
  unsupported: 'service worker unavailable',
};

/**
 * Renders the signal, not the data: a page with fifteen mocks must not produce fifteen lines. The
 * rules that *did* trigger are only interesting as a count — it is the misses that name a bug.
 */
export const formatDiagnostics = (diagnostics: TestDiagnostics): string[] => {
  const lines = [HEADER, `location    ${diagnostics.location}`];
  if (diagnostics.serviceWorker) {
    lines.push(`worker      ${WORKER_LABELS[diagnostics.serviceWorker]}`);
  }
  const mockRules = diagnostics.mockRules;

  if (mockRules) {
    const { registered, triggered, untriggered, uncontrolled } = mockRules;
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

    if (uncontrolled && uncontrolled.length === 1) {
      lines.push(
        `${LABEL}⚠ ${uncontrolled[0]} was registered before the service worker controlled the page`,
      );
    } else if (uncontrolled && uncontrolled.length > 1) {
      lines.push(
        `${LABEL}⚠ ${uncontrolled.length} registered before the service worker controlled the page`,
      );
      for (const alias of uncontrolled.slice(0, LIST_CAP)) lines.push(`${LABEL}  ${alias}`);
      const rest = uncontrolled.length - LIST_CAP;
      if (rest > 0) lines.push(`${LABEL}  +${rest} more`);
    }
  }

  lines.push(FOOTER);
  return lines;
};
