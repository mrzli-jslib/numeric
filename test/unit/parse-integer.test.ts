import { describe, expect, it } from 'vitest';

import { parseIntegerOrThrow, parseIntegerOrUndefined } from '../../src/parse-integer';

const FORMAT_MESSAGE = "'input' must be an integer";
const SAFE_INTEGER_MESSAGE = "'input' must parse to a safe integer";

describe('parse-integer', () => {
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
      input: '11.',
      expected: `${FORMAT_MESSAGE}, got "11."`,
    },
    {
      description: 'rejects a leading point',
      input: '.5',
      expected: `${FORMAT_MESSAGE}, got ".5"`,
    },
    {
      description: 'rejects a zero fraction',
      input: '11.0',
      expected: `${FORMAT_MESSAGE}, got "11.0"`,
    },
    {
      description: 'rejects a fraction',
      input: '11.1',
      expected: `${FORMAT_MESSAGE}, got "11.1"`,
    },
    {
      description: 'rejects exponent notation',
      input: '1e5',
      expected: `${FORMAT_MESSAGE}, got "1e5"`,
    },
    {
      description: 'rejects an integer above the largest safe integer',
      input: '9007199254740992',
      expected: `${SAFE_INTEGER_MESSAGE}, got "9007199254740992"`,
    },
    {
      description: 'rejects an integer below the smallest safe integer',
      input: '-9007199254740992',
      expected: `${SAFE_INTEGER_MESSAGE}, got "-9007199254740992"`,
    },
    {
      description: 'rejects an integer too large to be exact',
      input: '99999999999999999999',
      expected: `${SAFE_INTEGER_MESSAGE}, got "99999999999999999999"`,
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

  describe('parseIntegerOrThrow()', () => {
    describe('valid', () => {
      for (const example of VALID_EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const actual = parseIntegerOrThrow(example.input);
          expect(actual).toBe(example.expected);
        });
      }
    });

    describe('throws', () => {
      for (const example of INVALID_EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const call = () => {
            parseIntegerOrThrow(example.input);
          };
          expect(call).toThrow(new Error(example.expected));
        });
      }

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
      for (const example of VALID_EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const actual = parseIntegerOrUndefined(example.input);
          expect(actual).toBe(example.expected);
        });
      }
    });

    describe('invalid', () => {
      for (const example of INVALID_EXAMPLES) {
        const { description } = example;
        it(description, () => {
          const actual = parseIntegerOrUndefined(example.input);
          expect(actual).toBeUndefined();
        });
      }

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
