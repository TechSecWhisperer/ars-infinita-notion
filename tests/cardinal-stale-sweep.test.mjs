import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const grind = readFileSync(join(root, 'plugins/the-system-player/skills/grind/SKILL.md'), 'utf8');
const sweep = grind.split('\n').find((line) => line.includes('**Stale sweep')) ?? '';

test('the sweep exists in /grind', () => {
  assert.ok(sweep, 'no stale sweep bullet');
});

test('Applied quests silent past the threshold with no open Next Action get a proposal', () => {
  assert.match(sweep, /`Applied`.*14\+ days.*no open `Next Action`/);
  assert.match(sweep, /`Close – No Response` proposal/);
});

test('Saved quests with closed postings get a proposal', () => {
  assert.match(sweep, /`Saved`.*posting is closed/);
});

test('each proposal carries evidence', () => {
  assert.match(sweep, /days silent.*last activity.*posting status/);
});

test('nothing is closed without approval and approval writes a Battle Log trace', () => {
  assert.match(sweep, /Never close anything here/);
  assert.match(sweep, /only after the player approves/);
  assert.match(sweep, /Battle Log trace/);
});

test('closed quests become /respawn candidates with a suggested date', () => {
  assert.match(sweep, /\/respawn candidate/);
  assert.match(sweep, /respawn date/);
});

test('/grind stays read-only', () => {
  assert.match(grind, /read-only, with no exceptions/);
});
