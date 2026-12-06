const test = require('node:test');
const assert = require('node:assert');
test('deliberately red: proves the check fails on a failing test', () => {
  assert.strictEqual(1, 2);
});
