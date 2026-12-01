import { describe, expect, it } from 'vitest';

import { round } from '../../src/round';

const PRECISION_MESSAGE = "'precision' must be an integer from -308 to 308, got";
const VALUE_MESSAGE = "'value' must be a finite number, got";

describe('round', () => {
  describe('round()', () => {
    describe('valid', () => {
      describe('without precision', () => {
        interface Example {
          readonly description: string;
          readonly input: number;
          readonly expected: number;
        }

        const EXAMPLES: readonly Example[] = [
          { description: 'rounds down to an integer', input: 1.234, expected: 1 },
          { description: 'rounds up to an integer', input: 1.7, expected: 2 },
          { description: 'rounds a positive half up', input: 2.5, expected: 3 },
          { description: 'rounds a negative half toward zero', input: -2.5, expected: -2 },
          {
            description: 'keeps negative zero for a small negative value',
            input: -0.4,
            expected: -0,
          },
          { description: 'returns an integer unchanged', input: 15, expected: 15 },
        ];

        for (const example of EXAMPLES) {
          const { description } = example;
          it(description, () => {
            const actual = round(example.input);
            expect(actual).toBe(example.expected);
          });
        }
      });

      describe('with precision', () => {
        interface Example {
          readonly description: string;
          readonly input: {
            readonly value: number;
            readonly precision: number;
          };
          readonly expected: number;
        }

        const EXAMPLES: readonly Example[] = [
          {
            description: 'rounds to an integer with zero precision',
            input: { value: 1.234, precision: 0 },
            expected: 1,
          },
          {
            description: 'rounds to one decimal place',
            input: { value: 1.234, precision: 1 },
            expected: 1.2,
          },
          {
            description: 'rounds down to two decimal places',
            input: { value: 1.234, precision: 2 },
            expected: 1.23,
          },
          {
            description: 'rounds up to two decimal places',
            input: { value: 1.236, precision: 2 },
            expected: 1.24,
          },
          {
            description: 'rounds a negative value away from zero',
            input: { value: -1.236, precision: 2 },
            expected: -1.24,
          },
          {
            description: 'rounds a negative value toward zero',
            input: { value: -1.234, precision: 2 },
            expected: -1.23,
          },
          {
            description: 'rounds a positive half up',
            input: { value: 0.125, precision: 2 },
            expected: 0.13,
          },
          {
            description: 'rounds a negative half toward zero',
            input: { value: -0.125, precision: 2 },
            expected: -0.12,
          },
          {
            description: 'rounds to tens with a negative precision',
            input: { value: 15, precision: -1 },
            expected: 20,
          },
          {
            description: 'rounds to hundreds with a negative precision',
            input: { value: 1234, precision: -2 },
            expected: 1200,
          },
          {
            description: 'accepts the lowest precision',
            input: { value: 1e308, precision: -308 },
            expected: 1e308,
          },
          {
            description: 'accepts the highest precision',
            input: { value: 1.5, precision: 308 },
            expected: 1.5,
          },
          {
            description: 'returns infinity for a value that rounds up past the largest number',
            input: { value: Number.MAX_VALUE, precision: -308 },
            expected: Number.POSITIVE_INFINITY,
          },
          {
            description: 'keeps negative zero',
            input: { value: -0, precision: 2 },
            expected: -0,
          },
          {
            description: 'returns a value too large to scale unchanged',
            input: { value: 1e300, precision: 10 },
            expected: 1e300,
          },
          {
            description: 'returns the largest number unchanged',
            input: { value: Number.MAX_VALUE, precision: 0 },
            expected: Number.MAX_VALUE,
          },
        ];

        for (const example of EXAMPLES) {
          const { description } = example;
          it(description, () => {
            const { value, precision } = example.input;
            const actual = round(value, precision);
            expect(actual).toBe(example.expected);
          });
        }
      });
    });

    describe('throws', () => {
      interface InvalidExample {
        readonly description: string;
        readonly input: {
          readonly value: number;
          readonly precision: number;
        };
        readonly expected: string;
      }

      const INVALID_EXAMPLES: readonly InvalidExample[] = [
        {
          description: 'throws for a NaN value',
          input: { value: Number.NaN, precision: 2 },
          expected: `${VALUE_MESSAGE} NaN`,
        },
        {
          description: 'throws for an infinite value',
          input: { value: Number.POSITIVE_INFINITY, precision: 2 },
          expected: `${VALUE_MESSAGE} Infinity`,
        },
        {
          description: 'throws for a negative infinite value',
          input: { value: Number.NEGATIVE_INFINITY, precision: 2 },
          expected: `${VALUE_MESSAGE} -Infinity`,
        },
        {
          description: 'throws for a fractional precision',
          input: { value: 1, precision: 0.5 },
          expected: `${PRECISION_MESSAGE} 0.5`,
        },
        {
          description: 'throws for a precision above the range',
          input: { value: 1, precision: 309 },
          expected: `${PRECISION_MESSAGE} 309`,
        },
        {
          description: 'throws for a precision below the range',
          input: { value: 1, precision: -309 },
          expected: `${PRECISION_MESSAGE} -309`,
        },
        {
          description: 'throws for a NaN precision',
          input: { value: 1, precision: Number.NaN },
          expected: `${PRECISION_MESSAGE} NaN`,
        },
        {
          description: 'throws for an infinite precision',
          input: { value: 1, precision: Number.POSITIVE_INFINITY },
          expected: `${PRECISION_MESSAGE} Infinity`,
        },
      ];

      for (const example of INVALID_EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const { value, precision } = example.input;
          const call = () => {
            round(value, precision);
          };
          expect(call).toThrow(new Error(example.expected));
        });
      }
    });
  });
});
