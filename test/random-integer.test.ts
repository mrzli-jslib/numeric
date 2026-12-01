import { describe, expect, it } from 'vitest';

import { randomInteger } from '../src/random-integer';

describe('random-integer', () => {
  describe('randomInteger()', () => {
    it('throws when min is greater than max', () => {
      expect(() => randomInteger(10, 0)).toThrow("'min' must be less than or equal to 'max'");
    });

    it('throws when min is not a safe integer', () => {
      expect(() => randomInteger(0.5, 10)).toThrow("'min' must be a safe integer");
    });

    it('throws when max is not a safe integer', () => {
      expect(() => randomInteger(0, Number.POSITIVE_INFINITY)).toThrow(
        "'max' must be a safe integer",
      );
    });
  });
});
