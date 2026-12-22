import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const skill = read('plugins/the-system-player/skills/intake/SKILL.md');
const coaching = skill.split('## Story-first coaching')[1] ?? '';

test('/intake defines the loop stages in order, with numbers last', () => {
  const stages = ['**Scene**', '**Action**', '**Result**', '**Numbers**'].map((stage) => coaching.indexOf(stage));
  assert.ok(stages.every((at) => at > 0));
  assert.deepEqual(stages, [...stages].sort((a, b) => a - b));
  assert.match(coaching, /Open with a scene/);
});

test('/intake defines the gap labels and keeps its strength ratings', () => {
  for (const label of ['Missing', 'Unproven', 'Estimated']) assert.ok(coaching.includes(`**${label}**`), label);
  assert.match(coaching, /strength rating stays strong, medium or thin/);
});

test('/intake asks one prompt at a time, banks it first, and counts it toward the session cap', () => {
  assert.match(coaching, /One prompt at a time, banked before the next/);
  assert.match(coaching, /A prompt is one question/);
  assert.match(coaching, /same 5 questions per session/);
  assert.match(skill, /≤5 questions per session/);
});

test('/intake stops on the park signal, never inflates and puts wellbeing first', () => {
  assert.match(coaching, /"park it"[^\n]*stop at once/);
  // The guide promises that everything told so far stays banked, so the skill banks before it reports.
  assert.match(coaching, /First bank everything the player has told you[^\n]*Then say which parts are banked/);
  assert.match(coaching, /Add no claim, number or result the player did not give/);
  assert.match(coaching, /Wellbeing first/);
});

test('the guide promises only what /intake does', () => {
  const guide = read('docs/PLAYERS-GUIDE.md');
  for (const word of ['Missing', 'Unproven', 'Estimated', 'park it']) {
    assert.ok(guide.includes(word) && coaching.includes(word), word);
  }
});
