const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { add, subtract, multiply, divide, power, squareRoot } = require("../src/calculator");

describe("Calculator — add()", () => {
  it("adds two positive numbers", () => assert.equal(add(2, 3), 5));
  it("adds negative numbers", () => assert.equal(add(-1, -2), -3));
  it("adds zero", () => assert.equal(add(5, 0), 5));
  it("throws on non-number input", () => {
    assert.throws(() => add("2", 3), TypeError);
  });
});

describe("Calculator — subtract()", () => {
  it("subtracts two numbers", () => assert.equal(subtract(10, 4), 6));
  it("returns negative result", () => assert.equal(subtract(3, 7), -4));
  it("throws on non-number input", () => {
    assert.throws(() => subtract(null, 3), TypeError);
  });
});

describe("Calculator — multiply()", () => {
  it("multiplies two numbers", () => assert.equal(multiply(3, 4), 12));
  it("multiplies by zero", () => assert.equal(multiply(99, 0), 0));
  it("throws on non-number input", () => {
    assert.throws(() => multiply("a", 3), TypeError);
  });
});

describe("Calculator — divide()", () => {
  it("divides two numbers", () => assert.equal(divide(10, 2), 5));
  it("returns decimal result", () => assert.equal(divide(7, 2), 3.5));
  it("throws on division by zero", () => {
    assert.throws(() => divide(5, 0), RangeError);
  });
  it("throws on non-number input", () => {
    assert.throws(() => divide("10", 2), TypeError);
  });
});

describe("Calculator — power()", () => {
  it("raises to a power", () => assert.equal(power(2, 10), 1024));
  it("handles exponent of 0", () => assert.equal(power(5, 0), 1));
  it("throws on non-number input", () => {
    assert.throws(() => power(2, "3"), TypeError);
  });
});

describe("Calculator — squareRoot()", () => {
  it("calculates square root", () => assert.equal(squareRoot(9), 3));
  it("calculates irrational roots", () => assert.ok(Math.abs(squareRoot(2) - 1.41421) < 0.0001));
  it("throws on negative input", () => {
    assert.throws(() => squareRoot(-4), RangeError);
  });
});
