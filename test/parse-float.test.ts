import { describe, expect, it } from 'vitest';

import { parseFloatOrThrow } from '../src/parse-float';

describe('parse-float', () => {
  describe('parseFloatOrThrow()', () => {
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
        {
          input: '1.0',
          expected: 1,
        },
        {
          input: '1.01',
          expected: 1.01,
        },
        {
          input: '-1.2',
          expected: -1.2,
        },
      ];

      for (const example of EXAMPLES) {
        const description = JSON.stringify(example);
        it(description, () => {
          expect(parseFloatOrThrow(example.input)).toEqual(example.expected);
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
          input: 'a11',
        },
        {
          input: ' 11',
        },
        {
          input: '+1',
        },
        {
          input: '1.',
        },
        {
          input: '-1.',
        },
        {
          input: '1e5',
        },
        {
          input: '1,2',
        },
        {
          input: '1.2.3',
        },
      ];

      for (const example of EXAMPLES) {
        const description = JSON.stringify(example);
        it(description, () => {
          expect(() => parseFloatOrThrow(example.input)).toThrow(
            "'input' must be a decimal number",
          );
        });
      }

      it('throws for a value that is not a string', () => {
        expect(() =>
          parseFloatOrThrow(
            // @ts-expect-error a JavaScript caller can pass a value that is not a string
            5,
          ),
        ).toThrow("'input' must be a string");
      });

      it('throws for a number too large to be finite', () => {
        expect(() => parseFloatOrThrow('1'.repeat(400))).toThrow(
          "'input' must parse to a finite number",
        );
      });
    });
  });
});
