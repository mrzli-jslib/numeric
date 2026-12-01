# Numeric

Number utility functions: clamping, rounding, zero padding, strict parsing of numbers and random integers.

## Usage

```ts
import { clamp, round } from '@mrzli-jslib/numeric';

console.log(clamp(round(15.678, 1), 10, 12));
// 12
```

## API

#### `clamp`

Clamps the `value` number to the specified range.

```ts
const output = clamp(15, 10, 12);
console.log(output);
// 12
```

#### `parseFloatOrThrow`

Parses a string to a float, or throws an error if the input is of invalid type or format.

The parsed string must match `^-?\d+(?:\.\d+)?$` regex to be considered valid.

```ts
const output = parseFloatOrThrow('15.123456');
console.log(output);
// 15.123456
```

Here are some examples of invalid inputs:

```ts
parseFloatOrThrow('a'); // throws
parseFloatOrThrow('15.'); // throws
parseFloatOrThrow('+15'); // throws
parseFloatOrThrow('.12'); // throws
parseFloatOrThrow('5e2'); // throws
```

#### `parseIntegerOrThrow`

Parses a string to an integer, or throws an error if the input is of invalid type or format.

The parsed string must match `^-?\d+$` regex to be considered valid.

```ts
const output = parseIntegerOrThrow('15');
console.log(output);
// 15
```

Here are some examples of invalid inputs:

```ts
parseIntegerOrThrow('a'); // throws
parseIntegerOrThrow('15.2'); // throws
parseIntegerOrThrow('+15'); // throws
```

#### `padNonNegativeIntegerWithZeros`

Pads a non-negative integer with zeros on the left, to at least `minLength` characters. A value with more digits is returned unpadded.

Throws if the value is not a non-negative integer, or if the length is not a positive integer.

```ts
const output = padNonNegativeIntegerWithZeros(15, 5);
console.log(output);
// '00015'
```

#### `randomInteger`

Returns a random integer in the `[min, max]` range. Both the `min` and the `max` values are inclusive.

For example, `randomInteger(10, 20)` returns a random integer between `10` and `20` inclusive.

```ts
const output = randomInteger(10, 20);
console.log(output);
// 15 (for example, but could be any integer between 10 and 20 inclusive)
```

#### `round`

Rounds the `value` number to the specified number of decimal places.

```ts
const output = round(15.123456, 2);
console.log(output);
// 15.12
```

If the `precision` parameter is omitted, the number is rounded to the nearest integer.

```ts
const output = round(15.123456);
console.log(output);
// 15
```

A negative `precision` rounds to tens, hundreds and so on.

```ts
round(1234, -2); // 1200
round(15, -1); // 20
```

Halves round toward positive infinity, as with `Math.round`.

```ts
round(2.5); // 3
round(-2.5); // -2
round(0.125, 2); // 0.13
```

The result has the usual floating-point limits: `round(1.005, 2)` is `1`, because `1.005` is stored as a number slightly below it.

A value too large to scale to the `precision` has no digits to round, and is returned unchanged.

Throws if `precision` is not an integer from `-308` to `308`.

## License

MIT. See [LICENSE](LICENSE).
