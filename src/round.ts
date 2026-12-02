import { formatValue } from '@mrzli-jslib/inspect';

// 10 ** 308 is the largest power of ten below Number.MAX_VALUE, so the
// multiplier stays finite and nonzero for every precision in this range.
const MAX_PRECISION = 308;

/**
 * Rounds a number to a number of decimal places. A tie rounds toward positive
 * infinity, as `Math.round` does. A negative precision rounds to tens,
 * hundreds and so on.
 *
 * @param value The number to round.
 * @param precision The number of decimal places, an integer from -308 to 308.
 * The default is 0.
 * @returns `value` rounded to `precision` decimal places. A value too large to
 * have digits below the precision is returned unchanged. A value that rounds
 * beyond the largest number JavaScript can represent returns `Infinity`, such
 * as `round(1.7e308, -308)`.
 * @throws {Error} When `value` is not finite, or when `precision` is not an
 * integer from -308 to 308. The message is `'value' must be a finite number`
 * or `'precision' must be an integer from -308 to 308`, followed by the
 * received value.
 *
 * @example
 * round(15.678); // 16
 * round(15.678, 1); // 15.7
 * round(1567, -2); // 1600
 */
export function round(value: number, precision: number = 0): number {
  if (!Number.isFinite(value)) {
    throw new Error(`'value' must be a finite number, got ${formatValue(value)}`);
  }

  if (!Number.isInteger(precision) || Math.abs(precision) > MAX_PRECISION) {
    throw new Error(
      `'precision' must be an integer from ${-MAX_PRECISION} to ${MAX_PRECISION}, got ${formatValue(precision)}`,
    );
  }

  const multiplier = Math.pow(10, precision);
  const scaled = value * multiplier;
  // A value whose scaled form overflows has no digits below the precision,
  // so it is already rounded.
  if (!Number.isFinite(scaled)) {
    return value;
  }

  return Math.round(scaled) / multiplier;
}
