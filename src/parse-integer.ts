import { formatValue } from './format-value';

const INTEGER_REGEX = /^-?\d+$/;

const INTEGER_FAILURES = ['not-string', 'not-integer', 'not-safe'] as const;
type IntegerFailure = (typeof INTEGER_FAILURES)[number];

const REQUIREMENTS: Readonly<Record<IntegerFailure, string>> = {
  'not-string': 'be a string',
  'not-integer': 'be an integer',
  'not-safe': 'parse to a safe integer',
};

/**
 * Parses a string of digits with an optional leading minus sign to a safe
 * integer. Throws an `Error` for anything else, such as `"12abc"`, `"5.0"`,
 * `"+5"`, a value that is not a string, or an integer outside the safe range.
 *
 * Use `parseIntegerOrUndefined` where an invalid input is expected, such as
 * text a user typed.
 *
 * @param input The string to parse.
 * @returns The safe integer that `input` holds.
 * @throws {Error} When `input` is not a string, when it is not a string of
 * digits with an optional leading minus sign, or when the integer it holds is
 * outside the safe range. The message is `'input' must be a string`,
 * `'input' must be an integer` or `'input' must parse to a safe integer`,
 * followed by the received value.
 * @example
 * parseIntegerOrThrow('-12'); // -12
 * parseIntegerOrThrow('5.0'); // throws
 */
export function parseIntegerOrThrow(input: string): number {
  const result = parseIntegerResult(input);
  if (typeof result === 'number') {
    return result;
  }

  throw new Error(getFailureMessage(result, input));
}

/**
 * Parses like `parseIntegerOrThrow`, but returns `undefined` instead of
 * throwing when the input is invalid.
 *
 * @param input The string to parse.
 * @returns The safe integer that `input` holds, or `undefined` when `input` is
 * invalid.
 * @example
 * parseIntegerOrUndefined('-12'); // -12
 * parseIntegerOrUndefined('5.0'); // undefined
 */
export function parseIntegerOrUndefined(input: string): number | undefined {
  const result = parseIntegerResult(input);
  return typeof result === 'number' ? result : undefined;
}

function parseIntegerResult(input: string): number | IntegerFailure {
  if (typeof input !== 'string') {
    return 'not-string';
  }

  if (!INTEGER_REGEX.test(input)) {
    return 'not-integer';
  }

  const result = Number.parseInt(input, 10);
  return Number.isSafeInteger(result) ? result : 'not-safe';
}

function getFailureMessage(failure: IntegerFailure, input: string): string {
  return `'input' must ${REQUIREMENTS[failure]}, got ${formatValue(input)}`;
}
