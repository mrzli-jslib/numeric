# Backlog

Potential work, found by comparing the code with `docs/conventions/shared/`.

1. `randomInteger` has no tests for its random output. Undecided: how to test it, since `Math.random` can't be seeded. The options are stubbing `Math.random` in the test to check exact values, or checking properties (whole numbers within the bounds) over many real calls.
2. Consider JSDoc with a description and example on the exported functions.
