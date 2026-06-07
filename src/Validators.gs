/**
 * Input validation helpers for all custom functions.
 * Provides consistent, user-friendly error messages.
 * Centralized validation to prevent bugs and improve maintainability.
 */
class Validators {

  /**
   * Validate Ethereum address format.
   * @param {string} addr - Address to validate
   * @returns {boolean} True if valid (0x + 40 hex chars)
   */
  static isValidAddress(addr) {
    if (!addr || typeof addr !== "string") return false;
    if (addr.length !== 42) return false;
    if (!addr.startsWith("0x")) return false;
    if (!/^0x[0-9a-fA-F]{40}$/.test(addr)) return false;
    return true;
  }

  /**
   * Validate date format (YYYY-MM-DD).
   * @param {string} dateStr - Date to validate
   * @returns {boolean} True if valid date
   */
  static isValidDate(dateStr) {
    if (!dateStr || typeof dateStr !== "string") return false;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;

    var parts = dateStr.split("-");
    var year = parseInt(parts[0], 10);
    var month = parseInt(parts[1], 10);
    var day = parseInt(parts[2], 10);

    if (isNaN(year) || isNaN(month) || isNaN(day)) return false;
    if (month < 1 || month > 12) return false;
    if (day < 1 || day > 31) return false;
    if (year < 2009 || year > 2100) return false; // Bitcoin started 2009

    // Thorough date check
    var d = new Date(dateStr + "T00:00:00Z");
    return d instanceof Date && !isNaN(d) &&
           d.getFullYear() === year &&
           d.getMonth() + 1 === month &&
           d.getDate() === day;
  }

  /**
   * Validate chain name is in supported list.
   * @param {string} chain - Chain to validate
   * @returns {boolean} True if supported
   */
  static isValidChain(chain) {
    if (!chain || typeof chain !== "string") return false;
    return ChainManager.isValidChain(chain);
  }

  /**
   * Validate quote currency.
   * @param {string} currency - Currency code
   * @returns {boolean} True if valid
   */
  static isValidCurrency(currency) {
    if (!currency || typeof currency !== "string") return false;
    var valid = ["USD", "CAD", "EUR", "SGD", "INR", "JPY", "VND", "CNY", "KRW", "RUB", "TRY", "NGN", "ARS", "AUD", "CHF", "GBP"];
    return valid.indexOf(currency.toUpperCase()) !== -1;
  }

  /**
   * Validate token address (same as wallet address).
   * @param {string} addr - Address to validate
   * @returns {boolean} True if valid
   */
  static isValidTokenAddress(addr) {
    return this.isValidAddress(addr);
  }

  /**
   * Validate number is positive.
   * @param {number} num - Number to validate
   * @returns {boolean} True if valid
   */
  static isPositiveNumber(num) {
    var n = parseFloat(num);
    if (isNaN(n) || n <= 0) {
      return false;
    }
    return true;
  }

  /**
   * Validate page number is non-negative integer.
   * @param {number} page - Page number to validate
   * @returns {boolean} True if valid
   */
  static isValidPageNumber(page) {
    var p = parseInt(page, 10);
    if (isNaN(p) || p < 0) return false;
    return true;
  }

  /**
   * Validate days parameter is positive integer.
   * @param {number} days - Days to validate
   * @returns {boolean} True if valid
   */
  static isValidDays(days) {
    var d = parseInt(days, 10);
    if (isNaN(d) || d <= 0) return false;
    if (d > 365 * 10) return false; // Cap at 10 years
    return true;
  }

  // Error message formatters

  /**
   * Format address validation error.
   * @param {string} addr - Invalid address
   * @returns {string} User-friendly error message
   */
  static formatAddressError(addr) {
    return "Invalid address: '" + (addr || "empty") + "'. Expected 0x followed by 40 hex characters (e.g., 0x1234567890abcdef...)";
  }

  /**
   * Format date validation error.
   * @param {string} date - Invalid date
   * @returns {string} User-friendly error message
   */
  static formatDateError(date) {
    return "Invalid date: '" + (date || "empty") + "'. Expected YYYY-MM-DD format (e.g., 2026-06-04)";
  }

  /**
   * Format currency validation error.
   * @param {string} currency - Invalid currency
   * @returns {string} User-friendly error message
   */
  static formatCurrencyError(currency) {
    return "Invalid currency: '" + (currency || "empty") + "'. Valid: USD, CAD, EUR, SGD, INR, JPY, VND, CNY, KRW, RUB, TRY, NGN, ARS, AUD, CHF, GBP";
  }

  /**
   * Format chain validation error.
   * @param {string} chain - Invalid chain
   * @returns {string} User-friendly error message
   */
  static formatChainError(chain) {
    return "Chain '" + (chain || "empty") + "' not supported. Use =GR_CHAINS() to see all available chains.";
  }

  /**
   * Format number validation error.
   * @param {string} fieldName - Field name
   * @returns {string} User-friendly error message
   */
  static formatNumberError(fieldName) {
    return fieldName + " must be a positive number.";
  }

  /**
   * Format page number validation error.
   * @returns {string} User-friendly error message
   */
  static formatPageError() {
    return "Page must be a non-negative integer (0, 1, 2, ...)";
  }

  /**
   * Format days validation error.
   * @returns {string} User-friendly error message
   */
  static formatDaysError() {
    return "Days must be a positive integer (1 to 3650)";
  }

  /**
   * Format API key error.
   * @returns {string} User-friendly error message
   */
  static formatAPIKeyError() {
    return "API key not configured. Go to Extensions > GoldRush Sheets > Settings to add your API key.";
  }

  /**
   * Format rate limit error.
   * @returns {string} User-friendly error message
   */
  static formatRateLimitError() {
    return "Rate limited. You have exceeded the request rate. Please wait a moment and try again.";
  }

  /**
   * Format network error.
   * @returns {string} User-friendly error message
   */
  static formatNetworkError() {
    return "Network error. Please check your internet connection and try again.";
  }

  /**
   * Format API error.
   * @param {number} code - HTTP status code
   * @param {string} details - Error details
   * @returns {string} User-friendly error message
   */
  static formatAPIError(code, details) {
    if (code === 401) {
      return "Unauthorized. Your API key is invalid or expired. Check Settings.";
    } else if (code === 429) {
      return "Rate limited. Your plan allows a limited number of requests per second. Please wait and try again.";
    } else if (code >= 500) {
      return "API server error (HTTP " + code + "). The GoldRush API is experiencing issues. Please try again later.";
    } else if (code === 404) {
      return "Not found. The requested data does not exist (address may not have any activity on this chain).";
    }
    return "API error (HTTP " + code + "). " + (details || "Please try again.");
  }

  /**
   * Check if error array should be returned (error format: [["Error"], [message]]).
   * @param {*} value - Value to check
   * @returns {boolean} True if this is an error array
   */
  static isErrorArray(value) {
    return Array.isArray(value) &&
           value.length >= 2 &&
           Array.isArray(value[0]) &&
           value[0].length > 0 &&
           value[0][0] === "Error";
  }
}
