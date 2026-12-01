import { describe, test } from 'vitest';

import { parseIntegerOrThrow, parseIntegerOrUndefined } from '../../src/parse-integer';
import { BENCH_OPTIONS } from './bench-options';

// A local reference avoids the module runner's export getter overhead in the timed loop.
const parseIntegerOrThrowLocal = parseIntegerOrThrow;
const parseIntegerOrUndefinedLocal = parseIntegerOrUndefined;

describe('parse-integer', () => {
  describe('parseIntegerOrThrow()', () => {
    test('an integer string', async ({ bench }) => {
      const input = { text: '-123456' };
      await bench.compare(
        bench('parseIntegerOrThrow', () => parseIntegerOrThrowLocal(input.text)),
        bench('Number.parseInt', () => Number.parseInt(input.text, 10)),
        BENCH_OPTIONS,
      );
    });
  });

  describe('parseIntegerOrUndefined()', () => {
    test('an integer string', async ({ bench }) => {
      const input = { text: '-123456' };
      await bench.compare(
        bench('parseIntegerOrUndefined', () => parseIntegerOrUndefinedLocal(input.text)),
        bench('Number.parseInt', () => Number.parseInt(input.text, 10)),
        BENCH_OPTIONS,
      );
    });

    test('an invalid string', async ({ bench }) => {
      const input = { text: '12abc' };
      await bench.compare(
        bench('parseIntegerOrUndefined', () => parseIntegerOrUndefinedLocal(input.text)),
        bench('Number.parseInt', () => Number.parseInt(input.text, 10)),
        BENCH_OPTIONS,
      );
    });
  });
});
