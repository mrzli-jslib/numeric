export function padNonNegativeIntegerWithZeros(value: number, minLength: number): string {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new Error("'value' must be a non-negative safe integer");
  }

  if (!Number.isSafeInteger(minLength) || minLength <= 0) {
    throw new Error("'minLength' must be a positive safe integer");
  }

  return value.toString().padStart(minLength, '0');
}
