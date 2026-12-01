import { describe, test } from 'vitest';

import { round } from '../../src/round';

// A local reference avoids the module runner's export getter overhead in the timed loop.
const roundLocal = round;

describe('round', () => {
  describe('round()', () => {
    test('a decimal value to two places', async ({ bench }) => {
      await bench.compare(
        bench('round', () => roundLocal(1234.56789, 2)),
        bench('Math.round(value * 100) / 100', () => Math.round(1234.56789 * 100) / 100),
      );
    });
  });
});
