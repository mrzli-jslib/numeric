import { describe, test } from 'vitest';

import { padNonNegativeIntegerWithZeros } from '../../src/pad';
import { BENCH_OPTIONS } from './bench-options';

// A local reference avoids the module runner's export getter overhead in the timed loop.
const padNonNegativeIntegerWithZerosLocal = padNonNegativeIntegerWithZeros;

describe('pad', () => {
  describe('padNonNegativeIntegerWithZeros()', () => {
    test('a short integer padded to six digits', async ({ bench }) => {
      const input = { value: 42, minLength: 6 };
      await bench.compare(
        bench('padNonNegativeIntegerWithZeros', () =>
          padNonNegativeIntegerWithZerosLocal(input.value, input.minLength)),
        bench('String(value).padStart()', () => String(input.value).padStart(input.minLength, '0')),
        BENCH_OPTIONS,
      );
    });
  });
});
