import { describe, test } from 'vitest';

import { round } from '../../src/round';
import { BENCH_OPTIONS } from './bench-options';

// A local reference avoids the module runner's export getter overhead in the timed loop.
const roundLocal = round;

describe('round', () => {
  describe('round()', () => {
    test('a decimal value to two places', async ({ bench }) => {
      const input = { value: 1234.56789, precision: 2, multiplier: 100 };
      await bench.compare(
        bench('round', () => roundLocal(input.value, input.precision)),
        bench('Math.round(value * 100) / 100', () =>
          Math.round(input.value * input.multiplier) / input.multiplier),
        BENCH_OPTIONS,
      );
    });
  });
});
