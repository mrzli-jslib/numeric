export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(min)) {
    throw new Error("'min' must not be NaN");
  }

  if (Number.isNaN(max)) {
    throw new Error("'max' must not be NaN");
  }

  if (min > max) {
    throw new Error("'min' must be less than or equal to 'max'");
  }

  return Math.min(Math.max(value, min), max);
}
