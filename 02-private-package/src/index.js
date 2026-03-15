/**
 * Tutorial Private Utils - A sample private NPM package for GitHub Packages
 * 
 * This package demonstrates publishing to GitHub Packages (private registry).
 * Replace @YOUR-GITHUB-USERNAME with your actual GitHub username in package.json.
 */

/**
 * Validates an email format (basic check)
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid format
 */
function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email.trim());
}

/**
 * Masks sensitive data (e.g., credit card, SSN)
 * @param {string} value - Value to mask
 * @param {number} [visibleChars=4] - Number of chars to show at end
 * @returns {string} Masked string
 */
function maskSensitive(value, visibleChars = 4) {
  if (!value || typeof value !== 'string') return '';
  if (value.length <= visibleChars) return '*'.repeat(value.length);
  return '*'.repeat(value.length - visibleChars) + value.slice(-visibleChars);
}

/**
 * Generates a simple hash (for demo - not for security)
 * @param {string} str - String to hash
 * @returns {string} Hash-like string
 */
function simpleHash(str) {
  if (!str || typeof str !== 'string') return '';
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(16);
}

/**
 * Delays execution (async)
 * @param {number} ms - Milliseconds to wait
 * @returns {Promise<void>}
 */
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

module.exports = {
  isValidEmail,
  maskSensitive,
  simpleHash,
  delay,
};
