import { describe, test } from 'vitest';

import { parseIntegerOrThrow } from '../../src/parse-integer';

// A local reference avoids the module runner's export getter overhead in the timed loop.
const parseIntegerOrThrowLocal = parseIntegerOrThrow;

describe('parse-integer', () => {
  describe('parseIntegerOrThrow()', () => {
    test('an integer string', async ({ bench }) => {
      await bench.compare(
        bench('parseIntegerOrThrow', () => parseIntegerOrThrowLocal('-123456')),
        bench('Number.parseInt', () => Number.parseInt('-123456', 10)),
      );
    });
  });
});
