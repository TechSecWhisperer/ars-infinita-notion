import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const skill = readFileSync(
  new URL('../plugins/the-system-player/skills/browse/SKILL.md', import.meta.url),
  'utf8',
);
const section = skill.split('## Application forms: standing-rule check')[1] ?? '';

test('site and standing-rule check precede opening an application form', () => {
  assert.match(section, /Before opening any application form, check the site against the player's standing rules/);
  assert.match(section, /name the site and the rule/);
  assert.match(section, /employer route/);
});

test('agency-only postings get a direct-route offer and ask', () => {
  assert.match(section, /agency-only/);
  assert.match(section, /offer to contact the recruiter/);
  assert.match(section, /Proceed only on the player's approval/);
});

test('exception is recorded on the quest', () => {
  assert.match(section, /record the exception on the quest/);
});

test('post-submit notice covers saved and shared files, or unknown', () => {
  assert.match(section, /After submission, say whether the site saved the uploaded files and shares them, or that this is unknown/);
});
