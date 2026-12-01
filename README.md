# Numeric

Number utility functions: clamping, rounding, zero padding, strict parsing of numbers and random integers.

## Usage

```ts
import { clamp, round } from '@mrzli-jslib/numeric';

console.log(clamp(round(15.678, 1), 10, 12));
// 12
```

## Errors

Every function except the `OrUndefined` ones throws an `Error` for invalid input. The message names the parameter, says what it must be, and ends with the received value, as in `'input' must be an integer, got "1.5"`. A string is shown in double quotes, with escapes as in JSON. An object is shown as JSON, or as `[object]` when it cannot be turned into JSON, such as one with a circular reference. A function is shown as `[function]`. A result longer than 50 characters is cut to 50 characters and ends with `…`. The `OrUndefined` functions return `undefined` instead of throwing.

## API

### `clamp`

Clamps `value` to the range from `min` to `max`. Both bounds are inclusive, so a value equal to a bound is returned unchanged.

Throws if `value`, `min` or `max` is `NaN`, or if `min` is greater than `max`.

```ts
const output = clamp(15, 10, 12);
console.log(output);
// 12
```

### `parseFloatOrThrow`

Parses a string to a number.

Throws if the input is not a string, if it does not match the regex `^-?\d+(?:\.\d+)?$`, or if the number it holds is too large to be finite.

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
parseFloatOrThrow('1'.repeat(400)); // throws
```

### `parseFloatOrUndefined`

Parses a string to a number like `parseFloatOrThrow`, with the same strict rules, but returns `undefined` instead of throwing when the input is invalid. Use it for text a user typed, where the caller shows an error rather than catching one.

```ts
parseFloatOrUndefined('15.123456'); // 15.123456
parseFloatOrUndefined('15.'); // undefined
parseFloatOrUndefined('12abc'); // undefined
```

### `parseIntegerOrThrow`

Parses a string to an integer.

Throws if the input is not a string, if it does not match the regex `^-?\d+$`, or if the integer it holds is not a safe integer, so it could not be represented exactly. Safe integers are those from `Number.MIN_SAFE_INTEGER` to `Number.MAX_SAFE_INTEGER`.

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
parseIntegerOrThrow('99999999999999999999'); // throws
```

### `parseIntegerOrUndefined`

Parses a string to an integer like `parseIntegerOrThrow`, with the same strict rules, but returns `undefined` instead of throwing when the input is invalid. Use it for text a user typed, where the caller shows an error rather than catching one.

```ts
parseIntegerOrUndefined('15'); // 15
parseIntegerOrUndefined('15.2'); // undefined
parseIntegerOrUndefined('99999999999999999999'); // undefined
```

### `randomInteger`

Returns a random integer in the `[min, max]` range. Both the `min` and the `max` values are inclusive.

For example, `randomInteger(10, 20)` returns a random integer between `10` and `20` inclusive.

Throws if `min` or `max` is not a safe integer, or if `min` is greater than `max`.

```ts
const output = randomInteger(10, 20);
console.log(output);
// 15 (for example, but could be any integer between 10 and 20 inclusive)
```

### `round`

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

Floating-point limits apply. For example, `round(1.005, 2)` is `1`, because `1.005` is stored as a number slightly below it.

A value too large to scale to the `precision` has no digits to round, and is returned unchanged. A value that rounds up past `Number.MAX_VALUE` gives `Infinity`, as in `round(Number.MAX_VALUE, -308)`.

Throws if `value` is `NaN` or infinite, or if `precision` is not an integer from `-308` to `308`.

### `zeroPad`

Pads a non-negative integer with zeros on the left, to at least `minLength` characters. A value with more digits is returned unpadded.

Throws if `value` is not a non-negative safe integer, or if `minLength` is not an integer from `1` to `1000`.

```ts
const output = zeroPad(15, 5);
console.log(output);
// '00015'
```

## License

MIT. See [LICENSE](LICENSE).
