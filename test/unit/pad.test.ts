import { describe, expect, it } from 'vitest';

import { padNonNegativeIntegerWithZeros } from '../../src/pad';

interface PadInput {
  readonly value: number;
  readonly minLength: number;
}

const VALUE_MESSAGE = "'value' must be a non-negative safe integer, got";
const MIN_LENGTH_MESSAGE = "'minLength' must be an integer from 1 to 1000, got";

describe('pad', () => {
  describe('padNonNegativeIntegerWithZeros()', () => {
    describe('valid', () => {
      interface Example {
        readonly description: string;
        readonly input: PadInput;
        readonly expected: string;
      }

      const EXAMPLES: readonly Example[] = [
        {
          description: 'pads a one-digit value',
          input: { value: 1, minLength: 3 },
          expected: '001',
        },
        {
          description: 'pads to a longer length',
          input: { value: 1, minLength: 4 },
          expected: '0001',
        },
        {
          description: 'pads a two-digit value',
          input: { value: 10, minLength: 3 },
          expected: '010',
        },
        {
          description: 'pads zero',
          input: { value: 0, minLength: 3 },
          expected: '000',
        },
        {
          description: 'pads negative zero like zero',
          input: { value: -0, minLength: 3 },
          expected: '000',
        },
        {
          description: 'returns a value with as many digits as minLength unpadded',
          input: { value: 123, minLength: 3 },
          expected: '123',
        },
        {
          description: 'returns a value with more digits than minLength unpadded',
          input: { value: 2111, minLength: 3 },
          expected: '2111',
        },
        {
          description: 'pads to the maximum minLength',
          input: { value: 7, minLength: 1000 },
          expected: `${'0'.repeat(999)}7`,
        },
        {
          description: 'pads the largest safe integer',
          input: { value: Number.MAX_SAFE_INTEGER, minLength: 20 },
          expected: '00009007199254740991',
        },
      ];

      for (const example of EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const { value, minLength } = example.input;
          const actual = padNonNegativeIntegerWithZeros(value, minLength);
          expect(actual).toBe(example.expected);
        });
      }
    });

    describe('throws', () => {
      interface InvalidExample {
        readonly description: string;
        readonly input: PadInput;
        readonly expected: string;
      }

      const INVALID_EXAMPLES: readonly InvalidExample[] = [
        {
          description: 'throws for a negative value',
          input: { value: -1, minLength: 3 },
          expected: `${VALUE_MESSAGE} -1`,
        },
        {
          description: 'throws for a fractional value',
          input: { value: 1.2, minLength: 3 },
          expected: `${VALUE_MESSAGE} 1.2`,
        },
        {
          description: 'throws for a NaN value',
          input: { value: Number.NaN, minLength: 3 },
          expected: `${VALUE_MESSAGE} NaN`,
        },
        {
          description: 'throws for an infinite value',
          input: { value: Number.POSITIVE_INFINITY, minLength: 3 },
          expected: `${VALUE_MESSAGE} Infinity`,
        },
        {
          description: 'throws for a value above the largest safe integer',
          input: { value: 2 ** 53, minLength: 3 },
          expected: `${VALUE_MESSAGE} 9007199254740992`,
        },
        {
          description: 'throws for a value that would print in exponent notation',
          input: { value: 1e21, minLength: 3 },
          expected: `${VALUE_MESSAGE} 1e+21`,
        },
        {
          description: 'throws for a minLength above the maximum',
          input: { value: 1, minLength: 1001 },
          expected: `${MIN_LENGTH_MESSAGE} 1001`,
        },
        {
          description: 'throws for a huge minLength',
          input: { value: 1, minLength: 2 ** 40 },
          expected: `${MIN_LENGTH_MESSAGE} 1099511627776`,
        },
        {
          description: 'throws for a zero minLength',
          input: { value: 1, minLength: 0 },
          expected: `${MIN_LENGTH_MESSAGE} 0`,
        },
        {
          description: 'throws for a negative minLength',
          input: { value: 1, minLength: -1 },
          expected: `${MIN_LENGTH_MESSAGE} -1`,
        },
        {
          description: 'throws for a fractional minLength',
          input: { value: 1, minLength: 5.2 },
          expected: `${MIN_LENGTH_MESSAGE} 5.2`,
        },
        {
          description: 'throws for an infinite minLength',
          input: { value: 1, minLength: Number.POSITIVE_INFINITY },
          expected: `${MIN_LENGTH_MESSAGE} Infinity`,
        },
      ];

      for (const example of INVALID_EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const { value, minLength } = example.input;
          const call = () => {
            padNonNegativeIntegerWithZeros(value, minLength);
          };
          expect(call).toThrow(new Error(example.expected));
        });
      }
    });
  });
});
