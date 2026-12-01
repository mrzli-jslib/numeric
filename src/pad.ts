import { formatValue } from './format-value';

// `padStart` throws a `RangeError` for huge lengths, so a cap gives a clear error.
const MAX_MIN_LENGTH = 1000;

export function padNonNegativeIntegerWithZeros(value: number, minLength: number): string {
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
