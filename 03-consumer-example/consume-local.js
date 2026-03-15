#!/usr/bin/env node
/**
 * Consumer Example - Local Path (No npm link/install needed)
 * 
 * This script uses relative paths to consume both packages directly.
 * Useful for testing the tutorial without publishing or linking.
 * 
 * Run: node consume-local.js
 */

const path = require('path');

const publicUtils = require(path.join(__dirname, '../01-public-package/src/index.js'));
const privateUtils = require(path.join(__dirname, '../02-private-package/src/index.js'));

console.log('=== Local Consumption (No npm install needed) ===\n');

console.log('--- PUBLIC Package ---');
console.log('greet:', publicUtils.greet('Tutorial User'));
console.log('add(7, 8):', publicUtils.add(7, 8));
console.log('slugify:', publicUtils.slugify('NPM Package Tutorial'));

console.log('\n--- PRIVATE Package ---');
console.log('isValidEmail:', privateUtils.isValidEmail('user@test.com'));
console.log('maskSensitive:', privateUtils.maskSensitive('1234567890', 4));
console.log('simpleHash:', privateUtils.simpleHash('hello'));

console.log('\n✓ Both packages work via local paths!\n');
