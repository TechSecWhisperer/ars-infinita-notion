import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const skill = readFileSync(
  new URL('../plugins/the-system-player/skills/awaken/SKILL.md', import.meta.url),
  'utf8',
);

test('briefing and /levelup carry a read-only weekly LinkedIn snapshot', () => {
  assert.match(skill, /weekly read-only LinkedIn snapshot compared with the baseline note/);
  assert.match(skill, /change log/);
  assert.match(skill, /2026-12-28/);
  assert.match(skill, /one next-lever question/);
  assert.match(skill, /no new scheduler or trigger/);
  assert.match(skill, /Daily Quest Briefing or the Friday `\/levelup`/);
});
