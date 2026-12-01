export function randomInteger(min: number, max: number): number {
  if (!Number.isSafeInteger(min)) {
    throw new Error("'min' must be a safe integer");
  }

  if (!Number.isSafeInteger(max)) {
    throw new Error("'max' must be a safe integer");
  }

  if (min > max) {
    throw new Error("'min' must be less than or equal to 'max'");
  }

  // This is the library's source of randomness, so it is the documented
  // exception to effects coming from the caller.
  // oxlint-disable-next-line no-restricted-properties
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
