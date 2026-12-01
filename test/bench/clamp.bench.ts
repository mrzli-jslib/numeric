import { describe, test } from 'vitest';

import { clamp } from '../../src/clamp';
import { BENCH_OPTIONS } from './bench-options';

// A local reference avoids the module runner's export getter overhead in the timed loop.
const clampLocal = clamp;

describe('clamp', () => {
  describe('clamp()', () => {
    test('a value above the range', async ({ bench }) => {
      const input = { value: 15.5, min: 0, max: 10 };
      await bench.compare(
        bench('clamp', () => clampLocal(input.value, input.min, input.max)),
        bench('Math.min(Math.max())', () => Math.min(Math.max(input.value, input.min), input.max)),
        BENCH_OPTIONS,
      );
    });
  });
});
