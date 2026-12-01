import { describe, test } from 'vitest';

import { parseFloatOrThrow } from '../../src/parse-float';

// A local reference avoids the module runner's export getter overhead in the timed loop.
const parseFloatOrThrowLocal = parseFloatOrThrow;

describe('parse-float', () => {
  describe('parseFloatOrThrow()', () => {
    test('a decimal string', async ({ bench }) => {
      const input = { text: '-1234.5678' };
      await bench.compare(
        bench('parseFloatOrThrow', () => parseFloatOrThrowLocal(input.text)),
        bench('Number.parseFloat', () => Number.parseFloat(input.text)),
      );
    });
  });
});
