/**
 * Integration tests — simulate how modules work together end-to-end.
 * These tests are intentionally heavier and run ONLY in the merge queue
 * (triggered by the `merge_group` event), not on every PR push.
 *
 * Rationale: we want fast PR CI, but a thorough final gate before merging.
 */

const { describe, it, before } = require("node:test");
const assert = require("node:assert/strict");
const { add, divide, squareRoot } = require("../src/calculator");
const { isInRange, sanitizeString, isEmail } = require("../src/validator");

describe("Integration — compound math + validation pipeline", () => {
  // Simulate a score calculation pipeline
  it("calculates and validates a normalised score", () => {
    const raw = add(72, 18);           // 90
    const normalised = divide(raw, 100); // 0.90
    const percentage = normalised * 100;
    assert.equal(isInRange(percentage, 0, 100), true, "Score must be within 0-100");
  });

  it("computes a risk metric and validates it is within safe bounds", () => {
    const variance = squareRoot(add(multiply_safe(3, 3), multiply_safe(4, 4))); // sqrt(9+16) = 5
    assert.equal(variance, 5);
    assert.equal(isInRange(variance, 0, 100), true);
  });

  it("processes user input end-to-end: sanitize → validate → compute", () => {
    const rawInput = "  user@example.com  ";
    const cleaned = sanitizeString(rawInput);
    assert.equal(isEmail(cleaned), true, "Cleaned input should be a valid email");
  });
});

describe("Integration — error propagation across modules", () => {
  it("calculator errors are not swallowed by validator", () => {
    assert.throws(() => {
      const result = divide(10, 0); // throws RangeError
      isInRange(result, 0, 100);    // should never reach here
    }, RangeError);
  });
});

describe("Integration — performance sanity check", () => {
  it("completes 10,000 calculations in under 500ms", () => {
    const { add } = require("../src/calculator");
    const start = Date.now();
    for (let i = 0; i < 10_000; i++) {
      add(i, i + 1);
    }
    const elapsed = Date.now() - start;
    assert.ok(elapsed < 500, `Expected <500ms but took ${elapsed}ms`);
  });
});

// Helper used internally in tests
function multiply_safe(a, b) {
  return a * b;
}
