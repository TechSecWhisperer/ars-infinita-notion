import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const skill = readFileSync(
  new URL('../plugins/the-system-player/skills/report/SKILL.md', import.meta.url),
  'utf8',
);

test('rejection awards +25 once per quest after checking the ledger', () => {
  assert.match(skill, /`Rejected` earns \+25 XP once per quest/);
  assert.match(skill, /query the player's own XP Ledger[^.]*"Quest failed \(rejection\)" row before logging/);
  assert.match(skill, /a repeat `\/report` adds none/);
});

test('rejection offers the +25 lesson bonus in the same turn', () => {
  assert.match(skill, /In the same turn, offer the \+25 lesson bonus/);
});

test('reconciliation flags Rejected quests lacking a row even when totals match', () => {
  const levelup = readFileSync(new URL('../plugins/the-system-player/skills/levelup/SKILL.md', import.meta.url), 'utf8');
  assert.match(levelup, /flag every quest at `Stage: Rejected` with no "Quest failed \(rejection\)" row in the ledger, even when the card and ledger totals match/);
  assert.match(skill, /`\/levelup` flags any `Rejected` quest that still has no such row/);
});

test('non-rejection replies earn no new XP and scope stays on own instance', () => {
  assert.match(skill, /Non-rejection replies earn no new XP/);
  assert.match(skill, /only the player's own instance/);
});

test('the ledger row uses the Game Rules action name, so a row already logged for the quest is found', () => {
  const card = readFileSync(new URL('../plugins/the-system-player/references/boot-card.md', import.meta.url), 'utf8');
  assert.match(card, /^\| Quest failed \(rejection\) — effort banked \| 25 \|$/m);
  assert.match(skill, /append one \+25 row \("Quest failed \(rejection\) — effort banked: <role> @ <company>"\)/);
});

test('an outcome with no message text is recorded at once, and /respawn is named', () => {
  assert.match(skill, /Never hold the stage change or the XP until the text arrives/);
  assert.match(skill, /tell the player `\/respawn` is there/);
});
