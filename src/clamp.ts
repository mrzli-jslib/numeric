import { formatValue } from './format-value';

export function clamp(value: number, min: number, max: number): number {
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
