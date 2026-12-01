# Library rules

Rules for this library only. They add to `docs/conventions/shared/`, and
override it where they say so.

- The parse functions stay strict. Do not loosen their regexes, which the
  README documents.
- `randomInteger` reads `Math.random` itself, as an exception to the shared
  rule that effects come from the caller: it is the library's source of
  randomness, and callers don't pass one in. The lint ban on `Math.random` is
  disabled for that line. Its tests stub `Math.random` with `vi.spyOn`.
