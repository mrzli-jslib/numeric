# @mrzli-jslib/numeric

A small, public TypeScript library of number utility functions: clamping,
rounding, padding, strict parsing and random integers. `README.md` documents
its API.

## Rules

- Read `docs/conventions/shared/` before changing code, tests or docs.
- `docs/conventions/shared/` is copied from the meta repository and is not
  edited here. Library-specific rules go in this file or in other files in
  `docs/conventions/`. A library rule may override a shared one, with the
  reason stated.
- `src/index.ts` is the public API. A change to its exports updates the
  README in the same change.
- The library is self-contained. Nothing in it depends on the meta repository
  or on sibling folders.
- Bun is the package manager and runner, unless this file names an exception.
- Leave `bunfig.toml` alone. It holds the minimum release age for
  dependencies.
- Work in progress goes in `.scratch/`. Transient files go in
  `.scratch/temp/`, which Git ignores. Potential work goes in
  `.scratch/backlog.md`.

## Checks

- `git diff --check` for every change.
- `bun run fmt:check` too for a docs-only change.
- `bun run preflight` for anything else.

## Notes

- `parseFloatOrThrow` accepts only strings that match `^-?\d+(?:\.\d+)?$`, and
  `parseIntegerOrThrow` only strings that match `^-?\d+$`. Both throw on
  anything else, including a leading `+`, exponents, and surrounding
  whitespace.
- `padNonNegativeIntWithZeroes` throws unless the value is a non-negative
  integer and the length is a positive integer.
