/**
 * Test suite for Validators class.
 * Tests all input validation functions.
 */

function runValidatorsTests() {
  Logger.log("===== Testing Validators =====");
  var passed = 0;
  var failed = 0;

  // Address validation tests
  try {
    assertEquals(Validators.isValidAddress("0x1234567890123456789012345678901234567890"), true, "Valid address should pass");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  try {
    assertEquals(Validators.isValidAddress("0x"), false, "0x without 40 chars should fail");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  try {
    assertEquals(Validators.isValidAddress("not_an_address"), false, "Non-address format should fail");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  try {
    assertEquals(Validators.isValidAddress("1234567890123456789012345678901234567890"), false, "Missing 0x should fail");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  try {
    assertEquals(Validators.isValidAddress(null), false, "Null should fail");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  try {
    assertEquals(Validators.isValidAddress(""), false, "Empty string should fail");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  // Date validation tests
  try {
    assertEquals(Validators.isValidDate("2026-06-04"), true, "Valid date should pass");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  try {
    assertEquals(Validators.isValidDate("2026-13-01"), false, "Invalid month should fail");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  try {
    assertEquals(Validators.isValidDate("2026-06-31"), false, "Invalid day should fail");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  try {
    assertEquals(Validators.isValidDate("06-04-2026"), false, "Wrong format should fail");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  try {
    assertEquals(Validators.isValidDate("2008-01-01"), false, "Date before Bitcoin (2009) should fail");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  // Currency validation tests
  try {
    assertEquals(Validators.isValidCurrency("USD"), true, "USD should be valid");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  try {
    assertEquals(Validators.isValidCurrency("EUR"), true, "EUR should be valid");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  try {
    assertEquals(Validators.isValidCurrency("xyz"), false, "Invalid currency should fail");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  try {
    assertEquals(Validators.isValidCurrency(null), false, "Null currency should fail");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  // Page number validation tests
  try {
    assertEquals(Validators.isValidPageNumber(0), true, "Page 0 should be valid");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  try {
    assertEquals(Validators.isValidPageNumber(5), true, "Page 5 should be valid");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  try {
    assertEquals(Validators.isValidPageNumber(-1), false, "Negative page should fail");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  // Days validation tests
  try {
    assertEquals(Validators.isValidDays(1), true, "1 day should be valid");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  try {
    assertEquals(Validators.isValidDays(365), true, "365 days should be valid");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  try {
    assertEquals(Validators.isValidDays(0), false, "0 days should fail");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  try {
    assertEquals(Validators.isValidDays(-5), false, "Negative days should fail");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  // Error array detection tests
  try {
    assertEquals(Validators.isErrorArray([["Error"], ["message"]]), true, "Error array should be detected");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  try {
    assertEquals(Validators.isErrorArray([["Data"], ["value"]]), false, "Non-error array should not be detected");
    passed++;
  } catch (e) { Logger.log("FAIL: " + e.message); failed++; }

  Logger.log("\n===== Validators Test Results =====");
  Logger.log("PASSED: " + passed);
  Logger.log("FAILED: " + failed);
  Logger.log("TOTAL: " + (passed + failed));

  if (failed === 0) {
    Logger.log("✓ All validators tests passed!");
    return true;
  } else {
    Logger.log("✗ Some tests failed");
    return false;
  }
}

/**
 * Simple assertion helper.
 */
function assertEquals(actual, expected, message) {
  if (actual !== expected) {
    throw new Error("Assertion failed: " + (message || "") + " (expected " + expected + ", got " + actual + ")");
  }
}
