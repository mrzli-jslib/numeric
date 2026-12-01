import { describe, expect, it } from 'vitest';

import { parseFloatOrThrow, parseFloatOrUndefined } from '../../src/parse-float';

const FORMAT_MESSAGE = "'input' must be a decimal number";

describe('parse-float', () => {
  describe('parseFloatOrThrow()', () => {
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
        { description: 'parses a zero fraction', input: '1.0', expected: 1 },
        { description: 'parses a fraction', input: '1.01', expected: 1.01 },
        { description: 'parses a negative fraction', input: '-1.2', expected: -1.2 },
        { description: 'parses a leading zero', input: '007', expected: 7 },
        {
          description: 'parses a very large number',
          input: `1${'0'.repeat(308)}`,
          expected: 1e308,
        },
      ];

      for (const example of EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const actual = parseFloatOrThrow(example.input);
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
          input: '1.',
          expected: `${FORMAT_MESSAGE}, got "1."`,
        },
        {
          description: 'throws for a negative number with a trailing point',
          input: '-1.',
          expected: `${FORMAT_MESSAGE}, got "-1."`,
        },
        {
          description: 'throws for a leading point',
          input: '.12',
          expected: `${FORMAT_MESSAGE}, got ".12"`,
        },
        {
          description: 'throws for exponent notation',
          input: '1e5',
          expected: `${FORMAT_MESSAGE}, got "1e5"`,
        },
        {
          description: 'throws for a decimal comma',
          input: '1,2',
          expected: `${FORMAT_MESSAGE}, got "1,2"`,
        },
        {
          description: 'throws for two points',
          input: '1.2.3',
          expected: `${FORMAT_MESSAGE}, got "1.2.3"`,
        },
        {
          description: 'throws for a number too large to be finite',
          input: '1'.repeat(400),
          expected: `'input' must parse to a finite number, got "${'1'.repeat(49)}…`,
        },
      ];

      for (const example of INVALID_EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const call = () => {
            parseFloatOrThrow(example.input);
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
            parseFloatOrThrow(
              // @ts-expect-error a JavaScript caller can pass a value that is not a string
              example.input,
            );
          };
          expect(call).toThrow(new Error(example.expected));
        });
      }
    });
  });

  describe('parseFloatOrUndefined()', () => {
    describe('valid', () => {
      interface Example {
        readonly description: string;
        readonly input: string;
        readonly expected: number;
      }

      const EXAMPLES: readonly Example[] = [
        { description: 'parses zero', input: '0', expected: 0 },
        { description: 'parses negative zero', input: '-0', expected: -0 },
        { description: 'parses a negative integer', input: '-55', expected: -55 },
        { description: 'parses a zero fraction', input: '1.0', expected: 1 },
        { description: 'parses a fraction', input: '1.01', expected: 1.01 },
        { description: 'parses a negative fraction', input: '-1.2', expected: -1.2 },
        { description: 'parses a leading zero', input: '007', expected: 7 },
        {
          description: 'parses a very large number',
          input: `1${'0'.repeat(308)}`,
          expected: 1e308,
        },
      ];

      for (const example of EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const actual = parseFloatOrUndefined(example.input);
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
        { description: 'returns undefined for a trailing point', input: '5.' },
        { description: 'returns undefined for a leading point', input: '.5' },
        { description: 'returns undefined for exponent notation', input: '1e5' },
        { description: 'returns undefined for a decimal comma', input: '1,2' },
        { description: 'returns undefined for two points', input: '1.2.3' },
        {
          description: 'returns undefined for a number too large to be finite',
          input: '1'.repeat(400),
        },
      ];

      for (const example of INVALID_EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const actual = parseFloatOrUndefined(example.input);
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
          const actual = parseFloatOrUndefined(
            // @ts-expect-error a JavaScript caller can pass a value that is not a string
            example.input,
          );
          expect(actual).toBeUndefined();
        });
      }
    });
  });
});
