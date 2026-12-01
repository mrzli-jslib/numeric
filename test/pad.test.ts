import { describe, expect, it } from 'vitest';

import { padNonNegativeIntegerWithZeros } from '../src/pad';

describe('pad', () => {
  describe('padNonNegativeIntegerWithZeros()', () => {
    describe('valid', () => {
      interface Example {
        readonly input: {
          readonly value: number;
          readonly minLength: number;
        };
        readonly expected: string;
      }

      const EXAMPLES: readonly Example[] = [
        {
          input: {
            value: 1,
            minLength: 3,
          },
          expected: '001',
        },
        {
          input: {
            value: 1,
            minLength: 4,
          },
          expected: '0001',
        },
        {
          input: {
            value: 10,
            minLength: 3,
          },
          expected: '010',
        },
        {
          input: {
            value: 2111,
            minLength: 3,
          },
          expected: '2111',
        },
        {
          input: {
            value: 0,
            minLength: 3,
          },
          expected: '000',
        },
      ];

      for (const example of EXAMPLES) {
        const description = JSON.stringify(example);
        it(description, () => {
          expect(
            padNonNegativeIntegerWithZeros(example.input.value, example.input.minLength),
          ).toEqual(example.expected);
        });
      }
    });

    describe('throws', () => {
      interface Example {
        readonly input: {
          readonly value: number;
          readonly minLength: number;
        };
      }

      const EXAMPLES: readonly Example[] = [
        {
          input: {
            value: -1,
            minLength: 3,
          },
        },
        {
          input: {
            value: 1.2,
            minLength: 3,
          },
        },
        {
          input: {
            value: 1e21,
            minLength: 3,
          },
        },
        {
          input: {
            value: 2 ** 53,
            minLength: 3,
          },
        },
        {
          input: {
            value: 1,
            minLength: 0,
          },
        },
        {
          input: {
            value: 1,
            minLength: -1,
          },
        },
        {
          input: {
            value: 1,
            minLength: 5.2,
          },
        },
      ];

      for (const example of EXAMPLES) {
        const description = JSON.stringify(example);
        it(description, () => {
          expect(() =>
            padNonNegativeIntegerWithZeros(example.input.value, example.input.minLength),
          ).toThrow('must be');
        });
      }
    });
  });
});
