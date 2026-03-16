const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { isEmail, isPositiveInteger, isNonEmptyString, isInRange, isUrl, sanitizeString } = require("../src/validator");

describe("Validator — isEmail()", () => {
  it("accepts a valid email", () => assert.equal(isEmail("user@example.com"), true));
  it("accepts subdomain email", () => assert.equal(isEmail("user@mail.example.co.uk"), true));
  it("rejects missing @", () => assert.equal(isEmail("userexample.com"), false));
  it("rejects missing domain", () => assert.equal(isEmail("user@"), false));
  it("rejects non-string", () => assert.equal(isEmail(42), false));
});

describe("Validator — isPositiveInteger()", () => {
  it("accepts positive integer", () => assert.equal(isPositiveInteger(5), true));
  it("rejects zero", () => assert.equal(isPositiveInteger(0), false));
  it("rejects negative", () => assert.equal(isPositiveInteger(-3), false));
  it("rejects float", () => assert.equal(isPositiveInteger(1.5), false));
  it("rejects string", () => assert.equal(isPositiveInteger("5"), false));
});

describe("Validator — isNonEmptyString()", () => {
  it("accepts a normal string", () => assert.equal(isNonEmptyString("hello"), true));
  it("rejects empty string", () => assert.equal(isNonEmptyString(""), false));
  it("rejects whitespace-only string", () => assert.equal(isNonEmptyString("   "), false));
  it("rejects non-string", () => assert.equal(isNonEmptyString(null), false));
});

describe("Validator — isInRange()", () => {
  it("accepts value within range", () => assert.equal(isInRange(5, 1, 10), true));
  it("accepts boundary values", () => {
    assert.equal(isInRange(1, 1, 10), true);
    assert.equal(isInRange(10, 1, 10), true);
  });
  it("rejects out-of-range value", () => assert.equal(isInRange(11, 1, 10), false));
  it("throws on non-number argument", () => {
    assert.throws(() => isInRange("5", 1, 10), TypeError);
  });
});

describe("Validator — isUrl()", () => {
  it("accepts http URL", () => assert.equal(isUrl("http://example.com"), true));
  it("accepts https URL", () => assert.equal(isUrl("https://example.com/path?q=1"), true));
  it("rejects ftp URL", () => assert.equal(isUrl("ftp://example.com"), false));
  it("rejects plain string", () => assert.equal(isUrl("not-a-url"), false));
  it("rejects non-string", () => assert.equal(isUrl(42), false));
});

describe("Validator — sanitizeString()", () => {
  it("trims leading/trailing whitespace", () => assert.equal(sanitizeString("  hello  "), "hello"));
  it("collapses internal spaces", () => assert.equal(sanitizeString("hello   world"), "hello world"));
  it("throws on non-string", () => {
    assert.throws(() => sanitizeString(42), TypeError);
  });
});
