import { describe, test } from 'vitest';

import { padNonNegativeIntegerWithZeros } from '../../src/pad';

// A local reference avoids the module runner's export getter overhead in the timed loop.
const padNonNegativeIntegerWithZerosLocal = padNonNegativeIntegerWithZeros;

describe('pad', () => {
  describe('padNonNegativeIntegerWithZeros()', () => {
    test('a short integer padded to six digits', async ({ bench }) => {
      await bench.compare(
        bench('padNonNegativeIntegerWithZeros', () => padNonNegativeIntegerWithZerosLocal(42, 6)),
        bench('String(value).padStart()', () => String(42).padStart(6, '0')),
      );
    });
  });
});
