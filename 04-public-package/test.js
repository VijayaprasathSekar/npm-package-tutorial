/**
 * Test script - verifies the package builds and exports correctly
 * Run: npm test
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`✓ ${name}`);
    passed++;
  } catch (err) {
    console.log(`✗ ${name}`);
    console.log(`  ${err.message}`);
    failed++;
  }
}

test('build completes successfully', () => {
  execSync('npm run build', { stdio: 'pipe' });
});

test('dist/index.js exists', () => {
  const p = path.join(__dirname, 'dist', 'index.js');
  if (!fs.existsSync(p)) throw new Error('dist/index.js not found');
});

test('dist/index.umd.cjs exists', () => {
  const p = path.join(__dirname, 'dist', 'index.umd.cjs');
  if (!fs.existsSync(p)) throw new Error('dist/index.umd.cjs not found');
});

test('GreetingCard is exported', () => {
  const pkg = require('./dist/index.umd.cjs');
  if (typeof pkg.GreetingCard !== 'function') {
    throw new Error('GreetingCard should be a function');
  }
});

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
