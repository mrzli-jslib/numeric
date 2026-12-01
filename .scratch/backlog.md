# Backlog

Potential work, found by comparing the code with `docs/conventions/shared/`.

1. `randomInteger` includes `max`, but the README said it excludes it. The README now describes the code. Decide which behavior is intended, and change the code if it is the exclusive one.
2. `randomInteger` reads `Math.random` itself. Pass a random number source in, so it is testable (code style: effects come from the caller).
3. `randomInteger` has no test file (`test/random-integer.test.ts`).
4. Test imports use `../src/*.js`. Use extensionless imports (code style).
5. `round` fills `precision` with a default argument. Decide whether that is allowed for a public function under the shared defaults rule.
6. `parseFloatOrThrow` has an unreachable `NaN` check, and throws `TypeError` where its siblings throw `Error`.
7. `padNonNegativeIntWithZeroes` names its length parameter `maxLength` while the README calls it a length. The error message "an positive greater than zero" is ungrammatical.
8. `clamp`, `round` and `randomInteger` do not validate their inputs (`min > max`, `NaN`), unlike the parse and pad functions. Decide whether they should.
9. Consider JSDoc with a description and example on the exported functions.
10. Tests name cases with `it(JSON.stringify(example))` and have no `description` field. Use plain-words names (testing: how tests are written).
