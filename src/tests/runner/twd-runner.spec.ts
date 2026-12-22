import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as twd from '../../runner';

describe('twd runner', () => {
  beforeEach(() => {
    twd.clearTests();
    vi.clearAllMocks();
  });

  it('should call describe and it functions correctly', () => {
    const describeSpy = vi.spyOn(twd, 'describe');
    const itSpy = vi.spyOn(twd, 'it');
    const testFn = vi.fn();
    const groupFn = vi.fn(() => {
      twd.it('does something', testFn);
      twd.it('does something second test', testFn);
    });
    twd.describe('My group', groupFn);
    expect(describeSpy).toHaveBeenCalledWith('My group', expect.any(Function));
    expect(groupFn).toHaveBeenCalled();
    expect(itSpy).toHaveBeenCalledWith('does something', testFn);
    expect(itSpy).toHaveBeenCalledWith('does something second test', testFn);
    expect(testFn).not.toHaveBeenCalled();
    describeSpy.mockRestore();
    itSpy.mockRestore();
    const tests = twd.handlers;
    const testArray = Array.from(tests.values());
    expect(testArray).toHaveLength(3);
    expect(testArray[0].name).toBe('My group');
    expect(testArray[1].name).toBe('does something');
    expect(testArray[2].name).toBe('does something second test');
    expect(testArray[0].parent).toEqual(undefined);
    expect(testArray[0].type).toEqual('suite');
    expect(testArray[1].parent).toEqual(expect.anything());
    expect(testArray[1].type).toEqual('test');
    expect(testArray[2].parent).toEqual(expect.anything());
    expect(testArray[2].type).toEqual('test');
  });

  it('should throw error if beforeEach is called outside describe', () => {
    expect(() => {
      twd.beforeEach(() => {});
    }).toThrow('beforeEach() must be inside a describe()');
  });

  it('should call beforeEach before each test', async () => {
    const beforeEachFn = vi.fn();
    const testFn1 = vi.fn();
    const testFn2 = vi.fn();
    twd.describe('Group with beforeEach', () => {
      twd.beforeEach(beforeEachFn);
      twd.it('test 1', testFn1);
      twd.it('test 2', testFn2);
    });

    const tests = twd.handlers;
    const testArray = Array.from(tests.values());
    expect(testArray).toHaveLength(3);

    // Create a test runner to properly execute the tests
    const mockEvents = {
      onStart: vi.fn(),
      onPass: vi.fn(),
      onFail: vi.fn(),
      onSkip: vi.fn(),
      onSuiteStart: vi.fn(),
      onSuiteEnd: vi.fn(),
    };

    const runner = new twd.TestRunner(mockEvents);

    // Run the first test
    const firstTest = testArray.find((t) => t.name === 'test 1')!;
    await runner.runSingle(firstTest.id);
    expect(beforeEachFn).toHaveBeenCalledTimes(1);
    expect(testFn1).toHaveBeenCalledTimes(1);
    expect(testFn2).not.toHaveBeenCalled();

    // Reset mocks and run the second test
    beforeEachFn.mockClear();
    testFn1.mockClear();
    const secondTest = testArray.find((t) => t.name === 'test 2')!;
    await runner.runSingle(secondTest.id);
    expect(beforeEachFn).toHaveBeenCalledTimes(1);
    expect(testFn2).toHaveBeenCalledTimes(1);
    expect(testFn1).not.toHaveBeenCalled();
  });

  it('should throw error if afterEach is called outside describe', () => {
    expect(() => {
      twd.afterEach(() => {});
    }).toThrow('afterEach() must be inside a describe()');
  });

  it('should call afterEach after each test', async () => {
    const afterEachFn = vi.fn();
    const testFn1 = vi.fn();
    const testFn2 = vi.fn();
    twd.describe('Group with afterEach', () => {
      twd.afterEach(afterEachFn);
      twd.it('test 1', testFn1);
      twd.it('test 2', testFn2);
    });

    const tests = twd.handlers;
    const testArray = Array.from(tests.values());
    expect(testArray).toHaveLength(3);

    // Create a test runner to properly execute the tests
    const mockEvents = {
      onStart: vi.fn(),
      onPass: vi.fn(),
      onFail: vi.fn(),
      onSkip: vi.fn(),
      onSuiteStart: vi.fn(),
      onSuiteEnd: vi.fn(),
    };

    const runner = new twd.TestRunner(mockEvents);

    // Run the first test
    const firstTest = testArray.find((t) => t.name === 'test 1')!;
    await runner.runSingle(firstTest.id);
    expect(afterEachFn).toHaveBeenCalledTimes(1);
    expect(testFn1).toHaveBeenCalledTimes(1);
    expect(testFn2).not.toHaveBeenCalled();

    // Reset mocks and run the second test
    afterEachFn.mockClear();
    testFn1.mockClear();
    const secondTest = testArray.find((t) => t.name === 'test 2')!;
    await runner.runSingle(secondTest.id);
    expect(afterEachFn).toHaveBeenCalledTimes(1);
    expect(testFn2).toHaveBeenCalledTimes(1);
    expect(testFn1).not.toHaveBeenCalled();
  });

  it('should execute hooks in the correct order', async () => {
    const beforeEachFn1 = vi.fn();
    const beforeEachFn2 = vi.fn();
    const afterEachFn1 = vi.fn();
    const afterEachFn2 = vi.fn();
    twd.describe('Outer suite', () => {
      twd.beforeEach(beforeEachFn1);
      twd.afterEach(afterEachFn1);
      twd.describe('Inner suite', () => {
        twd.beforeEach(beforeEachFn2);
        twd.afterEach(afterEachFn2);
        twd.it('test in inner suite', () => {});
      });
    });

    const tests = twd.handlers;
    const testArray = Array.from(tests.values());

    // Create a test runner to properly execute the tests
    const mockEvents = {
      onStart: vi.fn(),
      onPass: vi.fn(),
      onFail: vi.fn(),
      onSkip: vi.fn(),
      onSuiteStart: vi.fn(),
      onSuiteEnd: vi.fn(),
    };

    const runner = new twd.TestRunner(mockEvents);

    const innerTest = testArray.find((t) => t.name === 'test in inner suite')!;
    await runner.runSingle(innerTest.id);

    expect(beforeEachFn1).toHaveBeenCalledBefore(beforeEachFn2);
    expect(afterEachFn2).toHaveBeenCalledBefore(afterEachFn1);
  });

  it('should only run tests marked as only when any test is marked as only', async () => {
    const testFn1 = vi.fn();
    const testFn2 = vi.fn();
    twd.describe('Suite with only', () => {
      twd.it('test 1', testFn1);
      twd.it.only('test 2', testFn2);
    });

    const tests = twd.handlers;
    const testArray = Array.from(tests.values());
    expect(testArray).toHaveLength(3);

    // Create a test runner to properly execute the tests
    const mockEvents = {
      onStart: vi.fn(),
      onPass: vi.fn(),
      onFail: vi.fn(),
      onSkip: vi.fn(),
      onSuiteStart: vi.fn(),
      onSuiteEnd: vi.fn(),
    };

    const runner = new twd.TestRunner(mockEvents);

    // Run all tests
    await runner.runAll();

    expect(testFn1).not.toHaveBeenCalled();
    expect(testFn2).toHaveBeenCalledTimes(1);
  });

  it('should skip tests marked as skip', async () => {
    const testFn1 = vi.fn();
    const testFn2 = vi.fn();
    twd.describe('Suite with skip', () => {
      twd.it('test 1', testFn1);
      twd.it.skip('test 2', testFn2);
    });

    const tests = twd.handlers;
    const testArray = Array.from(tests.values());
    expect(testArray).toHaveLength(3);

    // Create a test runner to properly execute the tests
    const mockEvents = {
      onStart: vi.fn(),
      onPass: vi.fn(),
      onFail: vi.fn(),
      onSkip: vi.fn(),
      onSuiteStart: vi.fn(),
      onSuiteEnd: vi.fn(),
    };

    const runner = new twd.TestRunner(mockEvents);

    // Run all tests
    await runner.runAll();

    expect(testFn1).toHaveBeenCalledTimes(1);
    expect(testFn2).not.toHaveBeenCalled();
    expect(mockEvents.onSkip).toHaveBeenCalledWith(expect.objectContaining({ name: 'test 2' }));
  });

  it('should run only tests matching provided IDs with runByIds', async () => {
    const testFn1 = vi.fn();
    const testFn2 = vi.fn();
    const testFn3 = vi.fn();
    twd.describe('Suite A', () => {
      twd.it('test 1', testFn1);
      twd.it('test 2', testFn2);
    });
    twd.describe('Suite B', () => {
      twd.it('test 3', testFn3);
    });

    const tests = Array.from(twd.handlers.values());
    const test1 = tests.find((t) => t.name === 'test 1')!;
    const test3 = tests.find((t) => t.name === 'test 3')!;

    const mockEvents = {
      onStart: vi.fn(),
      onPass: vi.fn(),
      onFail: vi.fn(),
      onSkip: vi.fn(),
      onSuiteStart: vi.fn(),
      onSuiteEnd: vi.fn(),
    };

    const runner = new twd.TestRunner(mockEvents);
    await runner.runByIds([test1.id, test3.id]);

    expect(testFn1).toHaveBeenCalledTimes(1);
    expect(testFn2).not.toHaveBeenCalled();
    expect(testFn3).toHaveBeenCalledTimes(1);
  });

  it('should respect beforeEach/afterEach hooks in runByIds', async () => {
    const beforeFn = vi.fn();
    const afterFn = vi.fn();
    const testFn1 = vi.fn();
    const testFn2 = vi.fn();
    twd.describe('Suite with hooks', () => {
      twd.beforeEach(beforeFn);
      twd.afterEach(afterFn);
      twd.it('included test', testFn1);
      twd.it('excluded test', testFn2);
    });

    const tests = Array.from(twd.handlers.values());
    const test1 = tests.find((t) => t.name === 'included test')!;

    const mockEvents = {
      onStart: vi.fn(),
      onPass: vi.fn(),
      onFail: vi.fn(),
      onSkip: vi.fn(),
      onSuiteStart: vi.fn(),
      onSuiteEnd: vi.fn(),
    };

    const runner = new twd.TestRunner(mockEvents);
    await runner.runByIds([test1.id]);

    expect(beforeFn).toHaveBeenCalledTimes(1);
    expect(afterFn).toHaveBeenCalledTimes(1);
    expect(testFn1).toHaveBeenCalledTimes(1);
    expect(testFn2).not.toHaveBeenCalled();
  });

  it('should respect .only and .skip within runByIds', async () => {
    const testFn1 = vi.fn();
    const testFn2 = vi.fn();
    const testFn3 = vi.fn();
    twd.describe('Suite', () => {
      twd.it('normal test', testFn1);
      twd.it.only('only test', testFn2);
      twd.it.skip('skip test', testFn3);
    });

    const tests = Array.from(twd.handlers.values());
    const allTestIds = tests.filter((t) => t.type === 'test').map((t) => t.id);

    const mockEvents = {
      onStart: vi.fn(),
      onPass: vi.fn(),
      onFail: vi.fn(),
      onSkip: vi.fn(),
      onSuiteStart: vi.fn(),
      onSuiteEnd: vi.fn(),
    };

    const runner = new twd.TestRunner(mockEvents);
    await runner.runByIds(allTestIds);

    expect(testFn1).not.toHaveBeenCalled();
    expect(testFn2).toHaveBeenCalledTimes(1);
    expect(testFn3).not.toHaveBeenCalled();
  });

  describe('retry mechanism', () => {
    it('should not retry when retryCount defaults to 1', async () => {
      const testFn = vi.fn(() => {
        throw new Error('always fails');
      });
      twd.describe('No retry suite', () => {
        twd.it('failing test', testFn);
      });

      const mockEvents = {
        onStart: vi.fn(),
        onPass: vi.fn(),
        onFail: vi.fn(),
        onSkip: vi.fn(),
      };

      const runner = new twd.TestRunner(mockEvents);
      await runner.runAll();

      expect(testFn).toHaveBeenCalledTimes(1);
      expect(mockEvents.onFail).toHaveBeenCalledTimes(1);
      expect(mockEvents.onPass).not.toHaveBeenCalled();
    });

    it('should retry and pass if second attempt succeeds', async () => {
      let callCount = 0;
      const testFn = vi.fn(() => {
        callCount++;
        if (callCount === 1) throw new Error('flaky fail');
      });
      twd.describe('Retry suite', () => {
        twd.it('flaky test', testFn);
      });

      const mockEvents = {
        onStart: vi.fn(),
        onPass: vi.fn(),
        onFail: vi.fn(),
        onSkip: vi.fn(),
      };

      const runner = new twd.TestRunner(mockEvents, { retryCount: 2 });
      await runner.runAll();

      expect(testFn).toHaveBeenCalledTimes(2);
      expect(mockEvents.onPass).toHaveBeenCalledTimes(1);
      expect(mockEvents.onPass).toHaveBeenCalledWith(
        expect.objectContaining({ name: 'flaky test' }),
        2,
      );
      expect(mockEvents.onFail).not.toHaveBeenCalled();
    });

    it('should fail after all retry attempts are exhausted', async () => {
      const testFn = vi.fn(() => {
        throw new Error('persistent fail');
      });
      twd.describe('All retries fail suite', () => {
        twd.it('always failing test', testFn);
      });

      const mockEvents = {
        onStart: vi.fn(),
        onPass: vi.fn(),
        onFail: vi.fn(),
        onSkip: vi.fn(),
      };

      const runner = new twd.TestRunner(mockEvents, { retryCount: 2 });
      await runner.runAll();

      expect(testFn).toHaveBeenCalledTimes(2);
      expect(mockEvents.onFail).toHaveBeenCalledTimes(1);
      expect(mockEvents.onFail).toHaveBeenCalledWith(
        expect.objectContaining({ name: 'always failing test' }),
        expect.objectContaining({ message: 'persistent fail' }),
      );
      expect(mockEvents.onPass).not.toHaveBeenCalled();
    });

    it('should run afterEach hooks on every attempt', async () => {
      let callCount = 0;
      const afterEachFn = vi.fn();
      const testFn = vi.fn(() => {
        callCount++;
        if (callCount === 1) throw new Error('flaky');
      });
      twd.describe('Hooks retry suite', () => {
        twd.afterEach(afterEachFn);
        twd.it('flaky with hooks', testFn);
      });

      const mockEvents = {
        onStart: vi.fn(),
        onPass: vi.fn(),
        onFail: vi.fn(),
        onSkip: vi.fn(),
      };

      const runner = new twd.TestRunner(mockEvents, { retryCount: 2 });
      await runner.runAll();

      expect(afterEachFn).toHaveBeenCalledTimes(2);
      expect(mockEvents.onPass).toHaveBeenCalledTimes(1);
    });

    it('should call onStart only once before all attempts', async () => {
      const testFn = vi.fn(() => {
        throw new Error('fail');
      });
      twd.describe('onStart suite', () => {
        twd.it('failing test', testFn);
      });

      const mockEvents = {
        onStart: vi.fn(),
        onPass: vi.fn(),
        onFail: vi.fn(),
        onSkip: vi.fn(),
      };

      const runner = new twd.TestRunner(mockEvents, { retryCount: 2 });
      await runner.runAll();

      expect(mockEvents.onStart).toHaveBeenCalledTimes(1);
    });

    it('should pass undefined retryAttempt on first-attempt success', async () => {
      const testFn = vi.fn();
      twd.describe('First attempt pass suite', () => {
        twd.it('passing test', testFn);
      });

      const mockEvents = {
        onStart: vi.fn(),
        onPass: vi.fn(),
        onFail: vi.fn(),
        onSkip: vi.fn(),
      };

      const runner = new twd.TestRunner(mockEvents, { retryCount: 2 });
      await runner.runAll();

      expect(testFn).toHaveBeenCalledTimes(1);
      expect(mockEvents.onPass).toHaveBeenCalledWith(
        expect.objectContaining({ name: 'passing test' }),
        undefined,
      );
    });
  });
});

describe('twd runner hook failures', () => {
  const events = () => ({
    onStart: vi.fn(),
    onPass: vi.fn(),
    onFail: vi.fn(),
    onSkip: vi.fn(),
  });

  beforeEach(() => {
    twd.clearTests();
    vi.clearAllMocks();
  });

  it('fails the test and keeps running the next ones when an afterEach throws', async () => {
    const nextTest = vi.fn();
    twd.describe('Suite with a broken afterEach', () => {
      twd.afterEach(() => {
        throw new Error('afterEach broke');
      });
      twd.it('first test', () => {});
    });
    twd.describe('Next suite', () => {
      twd.it('next test', nextTest);
    });

    const mockEvents = events();
    const runner = new twd.TestRunner(mockEvents);
    await expect(runner.runAll()).resolves.toBeDefined();

    expect(mockEvents.onFail).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'first test' }),
      expect.objectContaining({ message: 'afterEach broke' }),
    );
    expect(nextTest).toHaveBeenCalledTimes(1);
  });

  it('does not report a test as passed when its afterEach throws', async () => {
    twd.describe('Suite with a broken afterEach', () => {
      twd.afterEach(() => {
        throw new Error('afterEach broke');
      });
      twd.it('passing test', () => {});
    });

    const mockEvents = events();
    await new twd.TestRunner(mockEvents).runAll();

    expect(mockEvents.onPass).not.toHaveBeenCalled();
    expect(mockEvents.onFail).toHaveBeenCalledTimes(1);
  });

  it('keeps the test error when both the test and its afterEach throw', async () => {
    twd.describe('Suite with a broken afterEach', () => {
      twd.afterEach(() => {
        throw new Error('afterEach broke');
      });
      twd.it('failing test', () => {
        throw new Error('test broke');
      });
    });

    const mockEvents = events();
    await new twd.TestRunner(mockEvents).runAll();

    expect(mockEvents.onFail).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ message: 'test broke' }),
    );
  });

  it('retries a test whose afterEach failed on the first attempt', async () => {
    let afterCalls = 0;
    twd.describe('Suite with a flaky afterEach', () => {
      twd.afterEach(() => {
        afterCalls++;
        if (afterCalls === 1) throw new Error('afterEach broke');
      });
      twd.it('test', () => {});
    });

    const mockEvents = events();
    await new twd.TestRunner(mockEvents, { retryCount: 2 }).runAll();

    expect(mockEvents.onPass).toHaveBeenCalledTimes(1);
    expect(mockEvents.onFail).not.toHaveBeenCalled();
  });
});

describe('it.each', () => {
  const events = () => ({
    onStart: vi.fn(),
    onPass: vi.fn(),
    onFail: vi.fn(),
    onSkip: vi.fn(),
  });

  beforeEach(() => {
    twd.clearTests();
    vi.clearAllMocks();
  });

  it('it.each registers one test per array row and spreads arguments', async () => {
    const seen: Array<[number, string]> = [];
    const rows: Array<[number, string]> = [
      [1, '1.00 €'],
      [1000, '1,000.00 €'],
    ];
    twd.describe('price formatting', () => {
      twd.it.each(rows)('#%# formats %d as %s', (amount, expected) => {
        seen.push([amount, expected]);
      });
    });

    const tests = Array.from(twd.handlers.values()).filter((h) => h.type === 'test');
    expect(tests.map((t) => t.name)).toEqual([
      '#0 formats 1 as 1.00 €',
      '#1 formats 1000 as 1,000.00 €',
    ]);

    const mockEvents = events();
    await new twd.TestRunner(mockEvents).runAll();
    expect(seen).toEqual([
      [1, '1.00 €'],
      [1000, '1,000.00 €'],
    ]);
  });

  it('it.each passes object rows as one argument and formats top-level $key only', async () => {
    const seen: Array<{ role: string; canDelete: boolean }> = [];
    twd.describe('permissions', () => {
      twd.it.each([
        { role: 'admin', canDelete: true },
        { role: 'viewer', canDelete: false },
      ])('$role can delete: $canDelete ($missing, $role.name)', (row) => {
        seen.push(row);
      });
    });

    const tests = Array.from(twd.handlers.values()).filter((h) => h.type === 'test');
    expect(tests.map((t) => t.name)).toEqual([
      'admin can delete: true ($missing, $role.name)',
      'viewer can delete: false ($missing, $role.name)',
    ]);

    const mockEvents = events();
    await new twd.TestRunner(mockEvents).runAll();
    expect(seen).toEqual([
      { role: 'admin', canDelete: true },
      { role: 'viewer', canDelete: false },
    ]);
  });

  it('it.each wraps non-array primitive rows and leaves unsupported placeholders untouched', async () => {
    const seen: string[] = [];
    twd.describe('primitives', () => {
      twd.it.each(['alpha', 'beta'])('case %# %s %i %f %j %o %% $0', (value) => {
        seen.push(value);
      });
    });

    const tests = Array.from(twd.handlers.values()).filter((h) => h.type === 'test');
    expect(tests.map((t) => t.name)).toEqual([
      'case 0 alpha %i %f %j %o %% $0',
      'case 1 beta %i %f %j %o %% $0',
    ]);

    const mockEvents = events();
    await new twd.TestRunner(mockEvents).runAll();
    expect(seen).toEqual(['alpha', 'beta']);
  });

  it('it.each forwards TestOptions and throws on an empty table', () => {
    twd.describe('options', () => {
      twd.it.each([['mobile'], ['desktop']] as const)(
        'renders on %s',
        { viewport: 'mobile' },
        () => {},
      );
    });

    const tests = Array.from(twd.handlers.values()).filter((h) => h.type === 'test');
    expect(tests.every((t) => t.viewport?.[0] === 'mobile')).toBe(true);
    expect(() => twd.it.each([])).toThrow('it.each() called with an empty table');
  });
});
