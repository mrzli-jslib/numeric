import { describe, expect, it } from 'vitest';

import { parseIntegerOrThrow, parseIntegerOrUndefined } from '../../src/parse-integer';

const FORMAT_MESSAGE = "'input' must be an integer";
const SAFE_INTEGER_MESSAGE = "'input' must parse to a safe integer";

describe('parse-integer', () => {
  describe('parseIntegerOrThrow()', () => {
    describe('valid', () => {
      interface Example {
        readonly description: string;
        readonly input: string;
        readonly expected: number;
      }

      const EXAMPLES: readonly Example[] = [
        { description: 'parses zero', input: '0', expected: 0 },
        { description: 'parses negative zero', input: '-0', expected: -0 },
        { description: 'parses a one-digit integer', input: '5', expected: 5 },
        { description: 'parses a two-digit integer', input: '55', expected: 55 },
        { description: 'parses a negative integer', input: '-55', expected: -55 },
        { description: 'parses a leading zero', input: '007', expected: 7 },
        {
          description: 'parses the largest safe integer',
          input: '9007199254740991',
          expected: Number.MAX_SAFE_INTEGER,
        },
        {
          description: 'parses the smallest safe integer',
          input: '-9007199254740991',
          expected: Number.MIN_SAFE_INTEGER,
        },
      ];

      for (const example of EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const actual = parseIntegerOrThrow(example.input);
          expect(actual).toBe(example.expected);
        });
      }
    });

    describe('throws', () => {
      interface InvalidExample {
        readonly description: string;
        readonly input: string;
        readonly expected: string;
      }

      const INVALID_EXAMPLES: readonly InvalidExample[] = [
        {
          description: 'throws for an empty string',
          input: '',
          expected: `${FORMAT_MESSAGE}, got ""`,
        },
        { description: 'throws for a space', input: ' ', expected: `${FORMAT_MESSAGE}, got " "` },
        { description: 'throws for a letter', input: 'a', expected: `${FORMAT_MESSAGE}, got "a"` },
        {
          description: 'throws for a trailing letter',
          input: '11a',
          expected: `${FORMAT_MESSAGE}, got "11a"`,
        },
        {
          description: 'throws for a leading letter',
          input: 'a11',
          expected: `${FORMAT_MESSAGE}, got "a11"`,
        },
        {
          description: 'throws for a leading space',
          input: ' 11',
          expected: `${FORMAT_MESSAGE}, got " 11"`,
        },
        {
          description: 'throws for a plus sign',
          input: '+1',
          expected: `${FORMAT_MESSAGE}, got "+1"`,
        },
        {
          description: 'throws for a trailing point',
          input: '11.',
          expected: `${FORMAT_MESSAGE}, got "11."`,
        },
        {
          description: 'throws for a zero fraction',
          input: '11.0',
          expected: `${FORMAT_MESSAGE}, got "11.0"`,
        },
        {
          description: 'throws for a fraction',
          input: '11.1',
          expected: `${FORMAT_MESSAGE}, got "11.1"`,
        },
        {
          description: 'throws for exponent notation',
          input: '1e5',
          expected: `${FORMAT_MESSAGE}, got "1e5"`,
        },
        {
          description: 'throws for an integer above the largest safe integer',
          input: '9007199254740992',
          expected: `${SAFE_INTEGER_MESSAGE}, got "9007199254740992"`,
        },
        {
          description: 'throws for an integer below the smallest safe integer',
          input: '-9007199254740992',
          expected: `${SAFE_INTEGER_MESSAGE}, got "-9007199254740992"`,
        },
        {
          description: 'throws for an integer too large to be exact',
          input: '99999999999999999999',
          expected: `${SAFE_INTEGER_MESSAGE}, got "99999999999999999999"`,
        },
      ];

      for (const example of INVALID_EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const call = () => {
            parseIntegerOrThrow(example.input);
          };
          expect(call).toThrow(new Error(example.expected));
        });
      }

      interface NonStringExample {
        readonly description: string;
        readonly input: unknown;
        readonly expected: string;
      }

      const NON_STRING_EXAMPLES: readonly NonStringExample[] = [
        {
          description: 'throws for a number',
          input: 5,
          expected: "'input' must be a string, got 5",
        },
        {
          description: 'throws for an object',
          input: {},
          expected: "'input' must be a string, got {}",
        },
        {
          description: 'throws for undefined',
          input: undefined,
          expected: "'input' must be a string, got undefined",
        },
      ];

      for (const example of NON_STRING_EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const call = () => {
            parseIntegerOrThrow(
              // @ts-expect-error a JavaScript caller can pass a value that is not a string
              example.input,
            );
          };
          expect(call).toThrow(new Error(example.expected));
        });
      }
    });
  });

  describe('parseIntegerOrUndefined()', () => {
    describe('valid', () => {
      interface Example {
        readonly description: string;
        readonly input: string;
        readonly expected: number;
      }

      const EXAMPLES: readonly Example[] = [
        { description: 'parses zero', input: '0', expected: 0 },
        { description: 'parses negative zero', input: '-0', expected: -0 },
        { description: 'parses a two-digit integer', input: '55', expected: 55 },
        { description: 'parses a negative integer', input: '-55', expected: -55 },
        { description: 'parses a leading zero', input: '007', expected: 7 },
        {
          description: 'parses the largest safe integer',
          input: '9007199254740991',
          expected: Number.MAX_SAFE_INTEGER,
        },
        {
          description: 'parses the smallest safe integer',
          input: '-9007199254740991',
          expected: Number.MIN_SAFE_INTEGER,
        },
      ];

      for (const example of EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const actual = parseIntegerOrUndefined(example.input);
          expect(actual).toBe(example.expected);
        });
      }
    });

    describe('undefined', () => {
      interface InvalidExample {
        readonly description: string;
        readonly input: string;
      }

      const INVALID_EXAMPLES: readonly InvalidExample[] = [
        { description: 'returns undefined for an empty string', input: '' },
        { description: 'returns undefined for a letter', input: 'a' },
        { description: 'returns undefined for a trailing letter', input: '12abc' },
        { description: 'returns undefined for a leading space', input: ' 11' },
        { description: 'returns undefined for a plus sign', input: '+1' },
        { description: 'returns undefined for a trailing point', input: '11.' },
        { description: 'returns undefined for a leading point', input: '.5' },
        { description: 'returns undefined for a fraction', input: '11.1' },
        { description: 'returns undefined for exponent notation', input: '1e5' },
        {
          description: 'returns undefined for an integer above the largest safe integer',
          input: '9007199254740992',
        },
        {
          description: 'returns undefined for an integer below the smallest safe integer',
          input: '-9007199254740992',
        },
      ];

      for (const example of INVALID_EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const actual = parseIntegerOrUndefined(example.input);
          expect(actual).toBeUndefined();
        });
      }

      interface NonStringExample {
        readonly description: string;
        readonly input: unknown;
      }

      const NON_STRING_EXAMPLES: readonly NonStringExample[] = [
        { description: 'returns undefined for a number', input: 5 },
        { description: 'returns undefined for an object', input: {} },
        { description: 'returns undefined for undefined', input: undefined },
      ];

      for (const example of NON_STRING_EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const actual = parseIntegerOrUndefined(
            // @ts-expect-error a JavaScript caller can pass a value that is not a string
            example.input,
          );
          expect(actual).toBeUndefined();
        });
      }
    });
  });
});
