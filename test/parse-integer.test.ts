import { describe, expect, it } from 'vitest';

import { parseIntegerOrThrow } from '../src/parse-integer';

describe('parse-integer', () => {
  describe('parseIntegerOrThrow()', () => {
    describe('valid', () => {
      interface Example {
        readonly input: string;
        readonly expected: number;
      }

      const EXAMPLES: readonly Example[] = [
        {
          input: '0',
          expected: 0,
        },
        {
          input: '1',
          expected: 1,
        },
        {
          input: '5',
          expected: 5,
        },
        {
          input: '55',
          expected: 55,
        },
        {
          input: '-1',
          expected: -1,
        },
        {
          input: '-55',
          expected: -55,
        },
      ];

      for (const example of EXAMPLES) {
        const description = JSON.stringify(example);
        it(description, () => {
          expect(parseIntegerOrThrow(example.input)).toEqual(example.expected);
        });
      }
    });

    describe('throws', () => {
      interface Example {
        readonly input: string;
      }

      const EXAMPLES: readonly Example[] = [
        {
          input: '',
        },
        {
          input: ' ',
        },
        {
          input: 'a',
        },
        {
          input: '11a',
        },
        {
          input: '11.',
        },
        {
          input: '11.0',
        },
        {
          input: '11.1',
        },
        {
          input: 'a11',
        },
        {
          input: ' 11',
        },
        {
          input: '+1',
        },
      ];

      for (const example of EXAMPLES) {
        const description = JSON.stringify(example);
        it(description, () => {
          expect(() => parseIntegerOrThrow(example.input)).toThrow("'input' must be an integer");
        });
      }

      it('throws for a value that is not a string', () => {
        expect(() =>
          parseIntegerOrThrow(
            // @ts-expect-error a JavaScript caller can pass a value that is not a string
            5,
          ),
        ).toThrow("'input' must be a string");
      });

      it('throws for an integer too large to be exact', () => {
        expect(() => parseIntegerOrThrow('99999999999999999999')).toThrow(
          "'input' must parse to a safe integer",
        );
      });
    });
  });
});
