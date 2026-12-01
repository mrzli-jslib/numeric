const INTEGER_REGEX = /^-?\d+$/;

export function parseIntegerOrThrow(input: string): number {
  if (!INTEGER_REGEX.test(input)) {
    throw new Error(`Value is not integer: '${input}'`);
  }

  const result = Number.parseInt(input, 10);
  if (!Number.isSafeInteger(result)) {
    throw new Error("'input' must parse to a safe integer");
  }

  return result;
}
