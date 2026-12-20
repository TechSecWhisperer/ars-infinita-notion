import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const intake = readFileSync(
  new URL('../plugins/the-system-player/skills/intake/SKILL.md', import.meta.url),
  'utf8',
);

test('intake defines domain question sets with a not-sure escape', () => {
  assert.match(intake, /Domain question sets/i);
  assert.match(intake, /not sure/i);
});

test('intake banks STAR stories with a strength rating', () => {
  assert.match(intake, /STAR story/);
  assert.match(intake, /strength rating/i);
});

test('intake runs a mini-session and batch flows excavate once before building', () => {
  assert.match(intake, /mini-session/i);
  assert.match(intake, /Batch flows excavate once/i);
});
