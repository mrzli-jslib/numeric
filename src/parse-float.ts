import { formatValue } from './format-value';

const FLOAT_REGEX = /^-?\d+(?:\.\d+)?$/;

const FLOAT_FAILURES = ['not-string', 'not-decimal', 'not-finite'] as const;
type FloatFailure = (typeof FLOAT_FAILURES)[number];

const REQUIREMENTS: Readonly<Record<FloatFailure, string>> = {
  'not-string': 'be a string',
  'not-decimal': 'be a decimal number',
  'not-finite': 'parse to a finite number',
};

/**
 * Parses a decimal string, such as `"-12.5"`, to a number. Throws an `Error`
 * for anything else, such as `"12abc"`, `".5"`, `"5."`, `"1e5"`, a value that
 * is not a string, or a number too large to be finite.
 *
 * Use `parseFloatOrUndefined` where an invalid input is expected, such as text
 * a user typed.
 */
export function parseFloatOrThrow(input: string): number {
  const result = parseFloatResult(input);
  if (typeof result === 'number') {
    return result;
  }

  throw new Error(getFailureMessage(result, input));
}

/**
 * Parses like `parseFloatOrThrow`, but returns `undefined` instead of throwing
 * when the input is invalid.
 */
export function parseFloatOrUndefined(input: string): number | undefined {
  const result = parseFloatResult(input);
  return typeof result === 'number' ? result : undefined;
}

function parseFloatResult(input: string): number | FloatFailure {
  if (typeof input !== 'string') {
    return 'not-string';
  }

  if (!FLOAT_REGEX.test(input)) {
    return 'not-decimal';
  }

  const result = Number.parseFloat(input);
  return Number.isFinite(result) ? result : 'not-finite';
}

function getFailureMessage(failure: FloatFailure, input: string): string {
  return `'input' must ${REQUIREMENTS[failure]}, got ${formatValue(input)}`;
}
