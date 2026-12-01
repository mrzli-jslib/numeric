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
- Ask before changing `bunfig.toml`. It sets how dependencies are installed:
  exact versions and a minimum release age.
- Work in progress goes in `.scratch/`. Transient files go in
  `.scratch/temp/`, which Git ignores. Potential work goes in
  `.scratch/backlog.md`.

## Checks

- `bun run verify` for every change.
- `git diff --check` for every change.
- `bun run coverage` prints a per-file coverage table on demand. It has no
  thresholds and is not part of `verify`.

## Notes

- The parse functions stay strict. Do not loosen their regexes, which the
  README documents.
- `randomInteger` reads `Math.random` itself, as an exception to the shared
  rule that effects come from the caller: it is the library's source of
  randomness, and callers don't pass one in. The lint ban on `Math.random` is
  disabled for that line. Its tests stub `Math.random` with `vi.spyOn`.
