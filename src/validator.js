/**
 * Validator module — input validation utilities.
 * Used as demo domain logic for merge queue workflow checks.
 */

function isEmail(value) {
  if (typeof value !== "string") return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(value);
}

function isPositiveInteger(value) {
  return Number.isInteger(value) && value > 0;
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isInRange(value, min, max) {
  if (typeof value !== "number" || typeof min !== "number" || typeof max !== "number") {
    throw new TypeError("All arguments must be numbers");
  }
  return value >= min && value <= max;
}

function isUrl(value) {
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function sanitizeString(value) {
  if (typeof value !== "string") {
    throw new TypeError("Argument must be a string");
  }
  // Remove leading/trailing whitespace and collapse internal spaces
  return value.trim().replace(/\s+/g, " ");
}

module.exports = { isEmail, isPositiveInteger, isNonEmptyString, isInRange, isUrl, sanitizeString };
