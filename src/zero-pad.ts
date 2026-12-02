import { formatValue } from '@mrzli-jslib/inspect';

// `padStart` throws a `RangeError` for huge lengths, so a cap gives a clear error.
const MAX_MIN_LENGTH = 1000;

/**
 * Converts a non-negative integer to a string and pads it with leading zeros
 * to a minimum length. A longer result is not truncated.
 *
 * @param value The number to convert, a non-negative safe integer.
 * @param minLength The minimum length of the result, an integer from 1 to
 * 1000.
 * @returns The digits of `value`, with leading zeros up to `minLength`.
 * @throws {Error} When `value` is not a non-negative safe integer, or when
 * `minLength` is not an integer from 1 to 1000. The message is `'value' must
 * be a non-negative safe integer` or `'minLength' must be an integer from 1 to
 * 1000`, followed by the received value.
 *
 * @example
 * zeroPad(7, 3); // "007"
 * zeroPad(1234, 3); // "1234"
 */
export function zeroPad(value: number, minLength: number): string {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new Error(`'value' must be a non-negative safe integer, got ${formatValue(value)}`);
  }

  if (!Number.isInteger(minLength) || minLength < 1 || minLength > MAX_MIN_LENGTH) {
    throw new Error(
      `'minLength' must be an integer from 1 to ${MAX_MIN_LENGTH}, got ${formatValue(minLength)}`,
    );
  }

  return value.toString().padStart(minLength, '0');
}
