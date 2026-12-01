import { describe, expect, it } from 'vitest';

import { round } from '../src/round';

describe('round', () => {
  describe('round()', () => {
    interface Example {
      readonly input: {
        readonly value: number;
        readonly precision: number;
      };
      readonly expected: number;
    }

    const EXAMPLES: readonly Example[] = [
      {
        input: {
          value: 0,
          precision: 0,
        },
        expected: 0,
      },
      {
        input: {
          value: 1,
          precision: 0,
        },
        expected: 1,
      },
      {
        input: {
          value: 0.1,
          precision: 0,
        },
        expected: 0,
      },
      {
        input: {
          value: 0.5,
          precision: 0,
        },
        expected: 1,
      },
      {
        input: {
          value: 1.234,
          precision: 0,
        },
        expected: 1,
      },
      {
        input: {
          value: 1.234,
          precision: 1,
        },
        expected: 1.2,
      },
      {
        input: {
          value: 1.234,
          precision: 2,
        },
        expected: 1.23,
      },
      {
        input: {
          value: 1.236,
          precision: 2,
        },
        expected: 1.24,
      },
      {
        input: {
          value: -1.236,
          precision: 2,
        },
        expected: -1.24,
      },
      {
        input: {
          value: -1.234,
          precision: 2,
        },
        expected: -1.23,
      },
      {
        input: {
          value: -1.234,
          precision: 0,
        },
        expected: -1,
      },
      {
        input: {
          value: -0.5,
          precision: 0,
        },
        expected: -0,
      },
    ];

    for (const example of EXAMPLES) {
      const description = JSON.stringify(example);
      it(description, () => {
        const actual = round(example.input.value, example.input.precision);
        expect(actual).toEqual(example.expected);
      });
    }

    it('throws when precision is not an integer', () => {
      expect(() => round(1, 0.5)).toThrow("'precision' must be an integer from -308 to 308");
    });

    it('throws when precision is out of range', () => {
      expect(() => round(1, 309)).toThrow("'precision' must be an integer from -308 to 308");
    });

    it('returns a value too large to scale unchanged', () => {
      expect(round(1e300, 10)).toBe(1e300);
    });
  });
});
