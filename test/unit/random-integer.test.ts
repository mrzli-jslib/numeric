import { afterEach, describe, expect, it, vi } from 'vitest';

import { randomInteger } from '../../src/random-integer';

// The largest number below 1 that Math.random can return.
const LARGEST_RANDOM = 1 - 2 ** -53;

interface RandomIntegerBounds {
  readonly min: number;
  readonly max: number;
}

function stubRandom(value: number): void {
  vi.spyOn(Math, 'random').mockReturnValue(value);
}

describe('random-integer', () => {
  describe('randomInteger()', () => {
    afterEach(() => {
      vi.restoreAllMocks();
    });

    describe('valid', () => {
      interface Example {
        readonly description: string;
        readonly input: {
          readonly bounds: RandomIntegerBounds;
          readonly random: number;
        };
        readonly expected: number;
      }

      const EXAMPLES: readonly Example[] = [
        {
          description: 'returns min when the random value is 0',
          input: { bounds: { min: 10, max: 20 }, random: 0 },
          expected: 10,
        },
        {
          description: 'returns max when the random value is just below 1',
          input: { bounds: { min: 10, max: 20 }, random: LARGEST_RANDOM },
          expected: 20,
        },
        {
          description: 'returns the middle of the range for 0.5',
          input: { bounds: { min: 10, max: 20 }, random: 0.5 },
          expected: 15,
        },
        {
          description: 'returns min for a value inside its share of the range',
          input: { bounds: { min: 10, max: 20 }, random: 0.09 },
          expected: 10,
        },
        {
          description: 'returns the next integer at the start of its share',
          input: { bounds: { min: 10, max: 20 }, random: 0.1 },
          expected: 11,
        },
        {
          description: 'returns min of a negative range for 0',
          input: { bounds: { min: -5, max: 5 }, random: 0 },
          expected: -5,
        },
        {
          description: 'returns max of a negative range just below 1',
          input: { bounds: { min: -5, max: 5 }, random: LARGEST_RANDOM },
          expected: 5,
        },
        {
          description: 'returns the bound when min equals max',
          input: { bounds: { min: 7, max: 7 }, random: LARGEST_RANDOM },
          expected: 7,
        },
      ];

      for (const example of EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const { bounds, random } = example.input;
          stubRandom(random);
          const actual = randomInteger(bounds.min, bounds.max);
          expect(actual).toBe(example.expected);
        });
      }

      it('returns integers within the bounds with the real random source', () => {
        const actual = Array.from({ length: 10_000 }, () => randomInteger(-3, 3));
        for (const result of actual) {
          expect(Number.isInteger(result)).toBe(true);
          expect(result).toBeGreaterThanOrEqual(-3);
          expect(result).toBeLessThanOrEqual(3);
        }
      });
    });

    describe('throws', () => {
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
          expected: "'min' must be less than or equal to 'max', got 10 and 0",
        },
        {
          description: 'throws when min is fractional',
          input: { min: 0.5, max: 10 },
          expected: "'min' must be a safe integer, got 0.5",
        },
        {
          description: 'throws when min is NaN',
          input: { min: Number.NaN, max: 10 },
          expected: "'min' must be a safe integer, got NaN",
        },
        {
          description: 'throws when min is infinite',
          input: { min: Number.NEGATIVE_INFINITY, max: 10 },
          expected: "'min' must be a safe integer, got -Infinity",
        },
        {
          description: 'throws when min is below the smallest safe integer',
          input: { min: -(2 ** 53), max: 10 },
          expected: "'min' must be a safe integer, got -9007199254740992",
        },
        {
          description: 'throws when max is NaN',
          input: { min: 0, max: Number.NaN },
          expected: "'max' must be a safe integer, got NaN",
        },
        {
          description: 'throws when max is fractional',
          input: { min: 0, max: 9.5 },
          expected: "'max' must be a safe integer, got 9.5",
        },
        {
          description: 'throws when max is infinite',
          input: { min: 0, max: Number.POSITIVE_INFINITY },
          expected: "'max' must be a safe integer, got Infinity",
        },
        {
          description: 'throws when max is above the largest safe integer',
          input: { min: 0, max: 2 ** 53 },
          expected: "'max' must be a safe integer, got 9007199254740992",
        },
      ];

      for (const example of INVALID_EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const { min, max } = example.input;
          const call = () => {
            randomInteger(min, max);
          };
          expect(call).toThrow(new Error(example.expected));
        });
      }
    });
  });
});
