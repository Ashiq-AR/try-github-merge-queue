/**
 * Calculator module — basic arithmetic utilities.
 * Used as demo domain logic for merge queue workflow checks.
 */

function add(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Both arguments must be numbers");
  }
  return a + b;
}

function subtract(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Both arguments must be numbers");
  }
  return a - b;
}

function multiply(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Both arguments must be numbers");
  }
  return a * b;
}

function divide(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Both arguments must be numbers");
  }
  if (b === 0) {
    throw new RangeError("Cannot divide by zero");
  }
  return a / b;
}

function power(base, exponent) {
  if (typeof base !== "number" || typeof exponent !== "number") {
    throw new TypeError("Both arguments must be numbers");
  }
  return Math.pow(base, exponent);
}

function squareRoot(n) {
  if (typeof n !== "number") {
    throw new TypeError("Argument must be a number");
  }
  if (n < 0) {
    throw new RangeError("Cannot take square root of a negative number");
  }
  return Math.sqrt(n);
}

module.exports = { add, subtract, multiply, divide, power, squareRoot };
