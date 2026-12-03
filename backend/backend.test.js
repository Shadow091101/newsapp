const test = require('node:test');
const assert = require('node:assert');

test('Backend configuration sanity check', () => {
  const pkg = require('./package.json');
  assert.strictEqual(pkg.name, 'backend');
  assert.ok(pkg.dependencies.express, 'Express dependency should be installed');
});