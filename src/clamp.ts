import { formatValue } from '@mrzli-jslib/inspect';

/**
 * Limits a number to a range. Both bounds are inclusive, so a value equal to a
 * bound is returned unchanged.
 *
 * @param value The number to limit.
 * @param min The lower bound of the range.
 * @param max The upper bound of the range.
 * @returns `value` when it is within the range, otherwise the nearer bound.
 * @throws {Error} When `value`, `min` or `max` is `NaN`, or when `min` is
 * greater than `max`. The message is `'value' must not be NaN`,
 * `'min' must not be NaN` or `'max' must not be NaN`, followed by the received
 * value, or `'min' must be less than or equal to 'max'`, followed by both
 * received values.
 *
 * @example
 * clamp(15, 10, 12); // 12
 * clamp(5, 10, 12); // 10
 * clamp(11, 10, 12); // 11
 */
export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) {
    throw new Error(`'value' must not be NaN, got ${formatValue(value)}`);
  }

  if (Number.isNaN(min)) {
    throw new Error(`'min' must not be NaN, got ${formatValue(min)}`);
  }

  if (Number.isNaN(max)) {
    throw new Error(`'max' must not be NaN, got ${formatValue(max)}`);
  }

  if (min > max) {
    throw new Error(
      `'min' must be less than or equal to 'max', got ${formatValue(min)} and ${formatValue(max)}`,
    );
  }

  return Math.min(Math.max(value, min), max);
}
