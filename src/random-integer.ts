import { formatValue } from '@mrzli-jslib/inspect';

/**
 * Returns a random integer from `min` to `max`, with both bounds inclusive. The
 * integers are approximately equally likely, since it uses `Math.random`. It is
 * not suitable for security purposes.
 *
 * @param min The lowest integer to return, a safe integer.
 * @param max The highest integer to return, a safe integer.
 * @returns A random integer that is at least `min` and at most `max`.
 * @throws {Error} When `min` or `max` is not a safe integer, or when `min` is
 * greater than `max`. The message is `'min' must be a safe integer` or
 * `'max' must be a safe integer`, followed by the received value, or `'min'
 * must be less than or equal to 'max'`, followed by both received values.
 *
 * @example
 * randomInteger(1, 6); // an integer from 1 to 6, such as 4
 * randomInteger(5, 5); // 5
 */
export function randomInteger(min: number, max: number): number {
  if (!Number.isSafeInteger(min)) {
    throw new Error(`'min' must be a safe integer, got ${formatValue(min)}`);
  }

  if (!Number.isSafeInteger(max)) {
    throw new Error(`'max' must be a safe integer, got ${formatValue(max)}`);
  }

  if (min > max) {
    throw new Error(
      `'min' must be less than or equal to 'max', got ${formatValue(min)} and ${formatValue(max)}`,
    );
  }

  // This is the library's source of randomness, so it is the documented
  // exception to effects coming from the caller.
  // oxlint-disable-next-line no-restricted-properties
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
