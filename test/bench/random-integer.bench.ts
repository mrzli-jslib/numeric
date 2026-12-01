import { describe, test } from 'vitest';

import { randomInteger } from '../../src/random-integer';

// A local reference avoids the module runner's export getter overhead in the timed loop.
const randomIntegerLocal = randomInteger;

describe('random-integer', () => {
  describe('randomInteger()', () => {
    test('a die roll', async ({ bench }) => {
      await bench.compare(
        bench('randomInteger', () => randomIntegerLocal(1, 6)),
        // The baseline reads the same randomness the library does.
        // oxlint-disable-next-line no-restricted-properties
        bench('bare formula', () => Math.floor(Math.random() * (6 - 1 + 1)) + 1),
      );
    });
  });
});
