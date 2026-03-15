/**
 * Tutorial Awesome Utils - A sample public NPM package
 * 
 * This package demonstrates a minimal publishable public NPM package.
 * Replace "tutorial-awesome-utils" with your unique package name before publishing.
 */

/**
 * Greets a user by name
 * @param {string} name - The name to greet
 * @returns {string} A greeting message
 */
function greet(name) {
  if (!name || typeof name !== 'string') {
    return 'Hello, World!';
  }
  return `Hello, ${name}! Welcome to your first public NPM package.`;
}

/**
 * Adds two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Sum of a and b
 */
function add(a, b) {
  return Number(a) + Number(b);
}

/**
 * Formats a date to ISO string
 * @param {Date} [date=new Date()] - Date to format
 * @returns {string} ISO formatted date string
 */
function formatDate(date = new Date()) {
  return date instanceof Date ? date.toISOString() : new Date(date).toISOString();
}

/**
 * Creates a slug from a string
 * @param {string} text - Text to slugify
 * @returns {string} URL-friendly slug
 */
function slugify(text) {
  if (!text || typeof text !== 'string') return '';
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

module.exports = {
  greet,
  add,
  formatDate,
  slugify,
};
