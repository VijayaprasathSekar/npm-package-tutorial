#!/usr/bin/env node
/**
 * Consumer Example - Public Package
 * 
 * This script demonstrates consuming the PUBLIC package.
 * 
 * SETUP OPTIONS:
 * 
 * Option A - Local development (before publishing):
 *   npm link ../01-public-package
 * 
 * Option B - After publishing to npm:
 *   npm install tutorial-awesome-utils
 *   (Use your actual package name if you renamed it)
 * 
 * Then run: node consume-public.js
 */

let utils;

try {
  // Try to load the public package
  // If using npm link: requires('tutorial-awesome-utils')
  // If published: npm install tutorial-awesome-utils
  utils = require('tutorial-awesome-utils');
} catch (err) {
  // Fallback: use local path for tutorial (no install needed)
  try {
    utils = require('../01-public-package/src/index.js');
  } catch (e) {
    console.error('Could not load public package. Run one of:');
    console.error('  npm link ../01-public-package');
    console.error('  npm install tutorial-awesome-utils  (after publishing)');
    process.exit(1);
  }
}

console.log('=== Consuming PUBLIC Package ===\n');

console.log('1. greet("Developer"):');
console.log('   ', utils.greet('Developer'));

console.log('\n2. add(100, 42):');
console.log('   ', utils.add(100, 42));

console.log('\n3. formatDate():');
console.log('   ', utils.formatDate());

console.log('\n4. slugify("Hello World! How are you?"):');
console.log('   ', utils.slugify('Hello World! How are you?'));

console.log('\n✓ Public package consumed successfully!\n');
