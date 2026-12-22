import assert from 'node:assert/strict';
import test from 'node:test';
import { checkFeedHeadNotes, checkReleaseNotesShape } from '../tools/release_notes_rules.mjs';

const good = {
  title: 'v2.0.25 — Drafts for your routine messages',
  summary:
    'You can now ask the System to draft your routine messages. ' +
    'The drafts appear in your own chat so you can edit them. ' +
    'Nothing is ever sent for you. ' +
    'No XP, progression, or player data changes.',
  version: '2.0.25',
  type: 'Patch',
};

// Shared fixture set: the same cases and expected reasons are checked wherever these rules are mirrored.
export const FIXTURES = [
  ['good', {}, []],
  ['title prefix', { title: 'v2.0.24 — Drafts for your routine messages' }, ['title-prefix']],
  ['title length', { title: 'v2.0.25 — Drafts for your routine messages and a lot more for you to enjoy' }, ['title-too-long']],
  ['five sentences', { summary: 'One. Two. Three. Four. Five. No XP, progression, or player data changes.' }, ['summary-sentence-count']],
  ['long summary', { summary: `${'word '.repeat(100)}No XP, progression, or player data changes.` }, ['summary-too-long']],
  ['no mechanics line', { summary: 'You can now draft messages.' }, ['patch-mechanics-line-missing']],
  ['mechanics line without commas', { summary: 'You can now draft messages. No XP, progression or player data changes.' }, ['patch-mechanics-line-missing']],
  ['XP timing line', { summary: 'You can now draft messages. XP values and rules are unchanged.' }, []],
  ['XP timing line not at the end', { summary: 'XP values and rules are unchanged. You can now draft messages.' }, ['patch-mechanics-line-missing']],
  ['XP timing line reworded', { summary: 'You can now draft messages. XP values are unchanged.' }, ['patch-mechanics-line-missing']],
  ['minor needs no mechanics line', { type: 'Minor', summary: 'You can now draft messages.' }, []],
  ['exclamation', { title: 'v2.0.25 — Drafts are here!' }, ['exclamation-mark']],
  ['issue reference', { summary: 'You can now draft messages (#12). No XP, progression, or player data changes.' }, ['issue-reference']],
  ['internal path', { summary: 'See `tools/x` for more. No XP, progression, or player data changes.' }, ['internal-path']],
  ['empty summary', { summary: '' }, ['summary-sentence-count', 'patch-mechanics-line-missing']],
];

for (const [name, override, expected] of FIXTURES) {
  test(`release notes shape: ${name}`, () => {
    assert.deepEqual(checkReleaseNotesShape({ ...good, ...override }), expected);
  });
}

test('the feed head entry is the one checked', () => {
  const entry = { version: '2.0.25', title: good.title, player_facing_summary: good.summary, type: 'Patch' };
  const old = { version: '1.0.0', title: 'bad', player_facing_summary: '', type: 'Patch' };
  assert.equal(checkFeedHeadNotes({ head: '2.0.25', patches: [old, entry] }).state, 'PASS');
  const bad = checkFeedHeadNotes({ head: '2.0.25', patches: [old, { ...entry, player_facing_summary: 'Short.' }] });
  assert.deepEqual([bad.state, bad.reasons], ['FAIL', ['patch-mechanics-line-missing']]);
  assert.deepEqual(checkFeedHeadNotes({ head: '9.9.9', patches: [entry] }).reasons, ['head-entry-missing']);
});
