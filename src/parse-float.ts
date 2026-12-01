import { formatValue } from './format-value';

const FLOAT_REGEX = /^-?\d+(?:\.\d+)?$/;

export function parseFloatOrThrow(input: string): number {
  if (typeof input !== 'string') {
    throw new Error(`'input' must be a string, got ${formatValue(input)}`);
  }

  if (!FLOAT_REGEX.test(input)) {
    throw new Error(`'input' must be a decimal number, got ${formatValue(input)}`);
  }

  const result = Number.parseFloat(input);
  if (!Number.isFinite(result)) {
    throw new Error(`'input' must parse to a finite number, got ${formatValue(input)}`);
  }

  return result;
}
