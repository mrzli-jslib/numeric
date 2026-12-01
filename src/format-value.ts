const MAX_LENGTH = 50;
const ELLIPSIS = '…';
const OBJECT_PLACEHOLDER = '[object]';
const FUNCTION_PLACEHOLDER = '[function]';

/**
 * Formats a value for an error message. Strings are quoted, objects are
 * shown as JSON, and a long result is cut to a fixed length. It never throws.
 */
export function formatValue(value: unknown): string {
  return truncate(formatUntruncated(value));
}

function formatUntruncated(value: unknown): string {
  if (typeof value === 'string') {
    return `'${value}'`;
  }

  if (typeof value === 'function') {
    return FUNCTION_PLACEHOLDER;
  }

  if (typeof value === 'object' && value !== null) {
    return formatObject(value);
  }

  return String(value);
}

function formatObject(value: object): string {
  try {
    // JSON.stringify returns undefined when a toJSON method returns undefined.
    return JSON.stringify(value) ?? OBJECT_PLACEHOLDER;
  } catch {
    // Circular references and BigInt members make JSON.stringify throw.
    return OBJECT_PLACEHOLDER;
  }
}

function truncate(text: string): string {
  if (text.length <= MAX_LENGTH) {
    return text;
  }

  return `${text.slice(0, MAX_LENGTH)}${ELLIPSIS}`;
}
