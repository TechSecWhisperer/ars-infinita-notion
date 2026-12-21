import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../plugins/the-system-player/', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');

test('boot card requires Type, Status, Raised By and Date on every System Log row', () => {
  const card = read('references/boot-card.md');
  assert.ok(
    card.includes(
      'Every System Log row you add sets `Type`, `Status` (`Open` while it waits on someone, `Actioned` for a record of something done), `Raised By` and `Date`.'
    )
  );
});

test('/mercy Log it line names Type, Status, Raised By and Date', () => {
  const skill = read('skills/mercy/SKILL.md');
  const line = skill.split('\n').find((l) => l.includes('**Log it**'));
  assert.ok(line, 'Log it step exists');
  for (const field of ['Type:', 'Status:', 'Raised By:', 'Date:']) {
    assert.ok(line.includes(field), `missing ${field}`);
  }
  assert.ok(line.includes('Status: Actioned'));
});
