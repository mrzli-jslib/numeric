const FLOAT_REGEX = /^-?\d+(?:\.\d+)?$/;

export function parseFloatOrThrow(input: string): number {
  if (typeof input !== 'string') {
    throw new Error("'input' must be a string");
  }

  if (!FLOAT_REGEX.test(input)) {
    throw new Error("'input' must be a decimal number");
  }

  const result = Number.parseFloat(input);
  if (!Number.isFinite(result)) {
    throw new Error("'input' must parse to a finite number");
  }

  return result;
}
