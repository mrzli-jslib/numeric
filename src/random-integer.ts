export function randomInteger(min: number, max: number): number {
  // This is the library's source of randomness, so it is the documented
  // exception to effects coming from the caller.
  // oxlint-disable-next-line no-restricted-properties
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
