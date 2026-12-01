import { describe, test } from 'vitest';

import { randomInteger } from '../../src/random-integer';
import { BENCH_OPTIONS } from './bench-options';

// A local reference avoids the module runner's export getter overhead in the timed loop.
const randomIntegerLocal = randomInteger;

describe('random-integer', () => {
  describe('randomInteger()', () => {
    test('a die roll', async ({ bench }) => {
      const input = { min: 1, max: 6 };
      await bench.compare(
        bench('randomInteger', () => randomIntegerLocal(input.min, input.max)),
        bench('bare formula', () => {
          // The baseline reads the same randomness the library does.
          // oxlint-disable-next-line no-restricted-properties
          const random = Math.random();
          return Math.floor(random * (input.max - input.min + 1)) + input.min;
        }),
        BENCH_OPTIONS,
      );
    });
  });
});
