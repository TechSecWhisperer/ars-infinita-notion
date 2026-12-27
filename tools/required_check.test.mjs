import { test } from 'node:test';
import assert from 'node:assert/strict';

test('this test fails on purpose, so that a required check is red', () => {
  assert.fail('expected: this pull request is closed and never merged');
});
