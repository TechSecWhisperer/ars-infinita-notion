import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const skill = readFileSync(new URL('../plugins/the-system-player/skills/recruit/SKILL.md', import.meta.url), 'utf8');
const outreach = skill.split('## Outreach drafts')[1] ?? '';

test('all three modes share one research step', () => {
  for (const mode of ['Introduction', 'Referral', 'Learning']) assert.ok(outreach.includes(`**${mode}**`), mode);
  assert.match(outreach, /all three modes run the same research first/);
  assert.match(outreach, /live-pages rule in step 2/);
});

test('drafts state length and style rules', () => {
  assert.match(outreach, /at most 120 words/);
  assert.match(outreach, /no flattery and no emoji/);
});

test('approval is tied to exact text and recipient and is void on change', () => {
  assert.match(outreach, /exact text and the recipient/);
  assert.match(outreach, /void if either changes/);
});

test('no path sends a message', () => {
  assert.match(outreach, /no path sends a message/);
});

test('unavailable research is labelled, never invented', () => {
  assert.match(outreach, /`Research unavailable`/);
  assert.match(outreach, /Never invent/);
});

test('learning mode asks which skills and creates no application', () => {
  assert.match(outreach, /ask which skills/);
  assert.match(outreach, /Create no application/);
});
