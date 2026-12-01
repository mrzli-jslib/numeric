import { describe, expect, it } from 'vitest';

import { parseFloatOrThrow, parseFloatOrUndefined } from '../../src/parse-float';

const FORMAT_MESSAGE = "'input' must be a decimal number";

describe('parse-float', () => {
  interface ValidExample {
    readonly description: string;
    readonly input: string;
    readonly expected: number;
  }

  const VALID_EXAMPLES: readonly ValidExample[] = [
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

  interface InvalidExample {
    readonly description: string;
    readonly input: string;
    readonly expected: string;
  }

  const INVALID_EXAMPLES: readonly InvalidExample[] = [
    {
      description: 'rejects an empty string',
      input: '',
      expected: `${FORMAT_MESSAGE}, got ""`,
    },
    { description: 'rejects a space', input: ' ', expected: `${FORMAT_MESSAGE}, got " "` },
    { description: 'rejects a letter', input: 'a', expected: `${FORMAT_MESSAGE}, got "a"` },
    {
      description: 'rejects a trailing letter',
      input: '11a',
      expected: `${FORMAT_MESSAGE}, got "11a"`,
    },
    {
      description: 'rejects digits followed by letters',
      input: '12abc',
      expected: `${FORMAT_MESSAGE}, got "12abc"`,
    },
    {
      description: 'rejects a leading letter',
      input: 'a11',
      expected: `${FORMAT_MESSAGE}, got "a11"`,
    },
    {
      description: 'rejects a leading space',
      input: ' 11',
      expected: `${FORMAT_MESSAGE}, got " 11"`,
    },
    {
      description: 'rejects a plus sign',
      input: '+1',
      expected: `${FORMAT_MESSAGE}, got "+1"`,
    },
    {
      description: 'rejects a trailing point',
      input: '1.',
      expected: `${FORMAT_MESSAGE}, got "1."`,
    },
    {
      description: 'rejects a negative number with a trailing point',
      input: '-1.',
      expected: `${FORMAT_MESSAGE}, got "-1."`,
    },
    {
      description: 'rejects a leading point',
      input: '.12',
      expected: `${FORMAT_MESSAGE}, got ".12"`,
    },
    {
      description: 'rejects a leading point before one digit',
      input: '.5',
      expected: `${FORMAT_MESSAGE}, got ".5"`,
    },
    {
      description: 'rejects a trailing point after one digit',
      input: '5.',
      expected: `${FORMAT_MESSAGE}, got "5."`,
    },
    {
      description: 'rejects exponent notation',
      input: '1e5',
      expected: `${FORMAT_MESSAGE}, got "1e5"`,
    },
    {
      description: 'rejects a decimal comma',
      input: '1,2',
      expected: `${FORMAT_MESSAGE}, got "1,2"`,
    },
    {
      description: 'rejects two points',
      input: '1.2.3',
      expected: `${FORMAT_MESSAGE}, got "1.2.3"`,
    },
    {
      description: 'rejects a number too large to be finite',
      input: '1'.repeat(400),
      expected: `'input' must parse to a finite number, got "${'1'.repeat(49)}…`,
    },
  ];

  interface NonStringExample {
    readonly description: string;
    readonly input: unknown;
    readonly expected: string;
  }

  const NON_STRING_EXAMPLES: readonly NonStringExample[] = [
    {
      description: 'rejects a number',
      input: 5,
      expected: "'input' must be a string, got 5",
    },
    {
      description: 'rejects an object',
      input: {},
      expected: "'input' must be a string, got {}",
    },
    {
      description: 'rejects undefined',
      input: undefined,
      expected: "'input' must be a string, got undefined",
    },
  ];

  describe('parseFloatOrThrow()', () => {
    describe('valid', () => {
      for (const example of VALID_EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const actual = parseFloatOrThrow(example.input);
          expect(actual).toBe(example.expected);
        });
      }
    });

    describe('throws', () => {
      for (const example of INVALID_EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const call = () => {
            parseFloatOrThrow(example.input);
          };
          expect(call).toThrow(new Error(example.expected));
        });
      }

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
      for (const example of VALID_EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const actual = parseFloatOrUndefined(example.input);
          expect(actual).toBe(example.expected);
        });
      }
    });

    describe('invalid', () => {
      for (const example of INVALID_EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const actual = parseFloatOrUndefined(example.input);
          expect(actual).toBeUndefined();
        });
      }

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
