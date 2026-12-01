import { describe, expect, it } from 'vitest';

import { formatValue } from '../src/format-value';

describe('format-value', () => {
  describe('formatValue()', () => {
    interface Example {
      readonly description: string;
      readonly input: unknown;
      readonly expected: string;
    }

    const CIRCULAR: Record<string, unknown> = {};
    CIRCULAR['self'] = CIRCULAR;

    const EXAMPLES: readonly Example[] = [
      { description: 'formats an integer', input: 5, expected: '5' },
      { description: 'formats a fraction', input: 1.5, expected: '1.5' },
      { description: 'formats NaN', input: Number.NaN, expected: 'NaN' },
      { description: 'formats infinity', input: Number.POSITIVE_INFINITY, expected: 'Infinity' },
      { description: 'formats a boolean', input: true, expected: 'true' },
      { description: 'formats undefined', input: undefined, expected: 'undefined' },
      // oxlint-disable-next-line unicorn/no-null
      { description: 'formats null', input: null, expected: 'null' },
      { description: 'formats a bigint', input: 10n, expected: '10' },
      { description: 'formats a symbol', input: Symbol('id'), expected: 'Symbol(id)' },
      { description: 'quotes a string', input: 'abc', expected: "'abc'" },
      { description: 'quotes an empty string', input: '', expected: "''" },
      { description: 'formats an object as JSON', input: { key: 1 }, expected: '{"key":1}' },
      { description: 'formats an array as JSON', input: [1, 2], expected: '[1,2]' },
      {
        description: 'shows a placeholder for an object with a circular reference',
        input: CIRCULAR,
        expected: '[object]',
      },
      {
        description: 'shows a placeholder for an object that JSON cannot hold',
        input: { key: 1n },
        expected: '[object]',
      },
      {
        description: 'shows a placeholder for an object with a toJSON method returning undefined',
        input: { toJSON: (): undefined => undefined },
        expected: '[object]',
      },
      {
        description: 'shows a placeholder for a function',
        input: (): number => 1,
        expected: '[function]',
      },
      {
        description: 'keeps a result of the longest allowed length',
        input: 'a'.repeat(48),
        expected: `'${'a'.repeat(48)}'`,
      },
      {
        description: 'truncates a long string',
        input: 'a'.repeat(100),
        expected: `'${'a'.repeat(49)}…`,
      },
      {
        description: 'truncates a long object',
        input: { text: 'a'.repeat(100) },
        expected: `{"text":"${'a'.repeat(41)}…`,
      },
    ];

    for (const example of EXAMPLES) {
      const { description } = example;
      it(description, () => {
        expect(formatValue(example.input)).toBe(example.expected);
      });
    }
  });
});
