#!/usr/bin/env node
/**
 * Consumer Example - Private Package (GitHub Packages)
 * 
 * This script demonstrates consuming the PRIVATE package.
 * 
 * SETUP OPTIONS:
 * 
 * Option A - Local development (before publishing):
 *   npm link ../02-private-package
 *   (Package will be linked as @YOUR-GITHUB-USERNAME/tutorial-private-utils)
 * 
 * Option B - After publishing to GitHub Packages:
 *   1. Create .npmrc in this folder with:
 *      @YOUR-GITHUB-USERNAME:registry=https://npm.pkg.github.com
 *      //npm.pkg.github.com/:_authToken=YOUR_TOKEN
 *   2. npm install @YOUR-GITHUB-USERNAME/tutorial-private-utils
 * 
 * Then run: node consume-private.js
 */

// The private package uses scoped name: @username/package-name
// For local testing, we use the direct path
const packageName = '@YOUR-GITHUB-USERNAME/tutorial-private-utils';

let utils;

try {
  utils = require(packageName);
} catch (err) {
  try {
    // Fallback: use local path for tutorial (no install needed)
    utils = require('../02-private-package/src/index.js');
  } catch (e) {
    console.error('Could not load private package. Run one of:');
    console.error('  npm link ../02-private-package  (for local dev)');
    console.error('  npm install ' + packageName + '  (after publishing, update username in package.json first)');
    process.exit(1);
  }
}

console.log('=== Consuming PRIVATE Package ===\n');

console.log('1. isValidEmail("test@example.com"):');
console.log('   ', utils.isValidEmail('test@example.com'));

console.log('\n2. isValidEmail("invalid"):');
console.log('   ', utils.isValidEmail('invalid'));

console.log('\n3. maskSensitive("4111111111111111", 4):');
console.log('   ', utils.maskSensitive('4111111111111111', 4));

console.log('\n4. simpleHash("my-secret-key"):');
console.log('   ', utils.simpleHash('my-secret-key'));

console.log('\n✓ Private package consumed successfully!\n');
