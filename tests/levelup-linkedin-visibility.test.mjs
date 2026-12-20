import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const skill = readFileSync(
  new URL('../plugins/the-system-player/skills/awaken/SKILL.md', import.meta.url),
  'utf8',
);

test('briefing and /levelup carry a read-only weekly LinkedIn snapshot', () => {
  assert.match(skill, /weekly read-only LinkedIn snapshot compared with the player's own baseline/);
  assert.match(skill, /first snapshot, logged in the System Log/);
  assert.match(skill, /at least 7 days after the baseline/);
  assert.doesNotMatch(skill, /\b20\d\d-\d\d-\d\d\b/, 'no fixed calendar date: each player starts from their own baseline');
  assert.match(skill, /one next-lever question/);
  assert.match(skill, /no new scheduler or trigger/);
  assert.match(skill, /Daily Quest Briefing or the Friday `\/levelup`/);
});
