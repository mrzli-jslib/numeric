import { describe, expect, it } from 'vitest';

import { clamp } from '../../src/clamp';

interface ClampInput {
  readonly value: number;
  readonly min: number;
  readonly max: number;
}

describe('clamp', () => {
  describe('clamp()', () => {
    describe('valid', () => {
      interface Example {
        readonly description: string;
        readonly input: ClampInput;
        readonly expected: number;
      }

      const EXAMPLES: readonly Example[] = [
        {
          description: 'returns a value inside the range unchanged',
          input: { value: 1, min: 0, max: 10 },
          expected: 1,
        },
        {
          description: 'returns a value equal to min unchanged',
          input: { value: 0, min: 0, max: 10 },
          expected: 0,
        },
        {
          description: 'returns a value equal to max unchanged',
          input: { value: 10, min: 0, max: 10 },
          expected: 10,
        },
        {
          description: 'returns min for a value below the range',
          input: { value: -2, min: -1, max: 10 },
          expected: -1,
        },
        {
          description: 'returns max for a value above the range',
          input: { value: 20, min: 0, max: 10 },
          expected: 10,
        },
        {
          description: 'returns the bound when min equals max',
          input: { value: 5, min: 3, max: 3 },
          expected: 3,
        },
        {
          description: 'accepts infinite bounds',
          input: { value: 5, min: Number.NEGATIVE_INFINITY, max: Number.POSITIVE_INFINITY },
          expected: 5,
        },
        {
          description: 'clamps a very large value',
          input: { value: Number.MAX_VALUE, min: 0, max: 10 },
          expected: 10,
        },
        {
          description: 'keeps negative zero inside the range',
          input: { value: -0, min: -1, max: 1 },
          expected: -0,
        },
      ];

      for (const example of EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const { value, min, max } = example.input;
          const actual = clamp(value, min, max);
          expect(actual).toBe(example.expected);
        });
      }
    });

    describe('throws', () => {
      interface InvalidExample {
        readonly description: string;
        readonly input: ClampInput;
        readonly expected: string;
      }

      const INVALID_EXAMPLES: readonly InvalidExample[] = [
        {
          description: 'throws when min is greater than max',
          input: { value: 5, min: 10, max: 0 },
          expected: "'min' must be less than or equal to 'max', got 10 and 0",
        },
        {
          description: 'throws when value is NaN',
          input: { value: Number.NaN, min: 0, max: 10 },
          expected: "'value' must not be NaN, got NaN",
        },
        {
          description: 'throws when min is NaN',
          input: { value: 5, min: Number.NaN, max: 10 },
          expected: "'min' must not be NaN, got NaN",
        },
        {
          description: 'throws when max is NaN',
          input: { value: 5, min: 0, max: Number.NaN },
          expected: "'max' must not be NaN, got NaN",
        },
      ];

      for (const example of INVALID_EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const { value, min, max } = example.input;
          const call = () => {
            clamp(value, min, max);
          };
          expect(call).toThrow(new Error(example.expected));
        });
      }
    });
  });
});
