import { describe, expect, it } from 'vitest';

import { randomInteger } from '../src/random-integer';

describe('random-integer', () => {
  describe('randomInteger()', () => {
    interface InvalidExample {
      readonly description: string;
      readonly input: {
        readonly min: number;
        readonly max: number;
      };
      readonly expected: string;
    }

    const INVALID_EXAMPLES: readonly InvalidExample[] = [
      {
        description: 'throws when min is greater than max',
        input: { min: 10, max: 0 },
        expected: "'min' must be less than or equal to 'max'",
      },
      {
        description: 'throws when min is fractional',
        input: { min: 0.5, max: 10 },
        expected: "'min' must be a safe integer",
      },
      {
        description: 'throws when min is NaN',
        input: { min: Number.NaN, max: 10 },
        expected: "'min' must be a safe integer",
      },
      {
        description: 'throws when min is infinite',
        input: { min: Number.NEGATIVE_INFINITY, max: 10 },
        expected: "'min' must be a safe integer",
      },
      {
        description: 'throws when min is below the smallest safe integer',
        input: { min: -(2 ** 53), max: 10 },
        expected: "'min' must be a safe integer",
      },
      {
        description: 'throws when max is NaN',
        input: { min: 0, max: Number.NaN },
        expected: "'max' must be a safe integer",
      },
      {
        description: 'throws when max is fractional',
        input: { min: 0, max: 9.5 },
        expected: "'max' must be a safe integer",
      },
      {
        description: 'throws when max is infinite',
        input: { min: 0, max: Number.POSITIVE_INFINITY },
        expected: "'max' must be a safe integer",
      },
      {
        description: 'throws when max is above the largest safe integer',
        input: { min: 0, max: 2 ** 53 },
        expected: "'max' must be a safe integer",
      },
    ];

    for (const example of INVALID_EXAMPLES) {
      const { description } = example;
      it(description, () => {
        const { min, max } = example.input;
        expect(() => randomInteger(min, max)).toThrow(example.expected);
      });
    }
  });
});
