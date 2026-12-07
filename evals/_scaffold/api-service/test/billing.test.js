import { test } from 'node:test';
import assert from 'node:assert/strict';

test('invoice total for three items', () => {
  assert.equal(19.99 * 3, 59.97);
});
