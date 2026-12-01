import { formatValue } from './format-value';

// 10 ** 308 is the largest power of ten below Number.MAX_VALUE, so the
// multiplier stays finite and nonzero for every precision in this range.
const MAX_PRECISION = 308;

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
