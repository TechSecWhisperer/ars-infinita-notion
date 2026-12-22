import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const engage = readFileSync(
  new URL('../plugins/the-system-player/skills/engage/SKILL.md', import.meta.url),
  'utf8',
);

test('confirmed submission with no file name writes quest, Battle Log and letter note at once', () => {
  assert.match(engage, /Confirmed submission, no file name/);
  assert.match(engage, /write the quest, Battle Log and letter note at once/i);
  assert.match(engage, /Mark unknowns/);
});

test('lookup order is Notion, then the application site, then ask', () => {
  assert.match(engage, /check Notion first, then the application site, then ask/i);
});

test('new stories are banked the same turn and unwritten items reach the next briefing', () => {
  assert.match(engage, /bank any new STAR stories[^\n]*same turn/i);
  const card = readFileSync(new URL('../plugins/the-system-player/references/boot-card.md', import.meta.url), 'utf8');
  const briefing = card.slice(card.indexOf('## Daily Briefing Guidance'));
  assert.match(engage, /Daily Log entry as an `Unwritten:` line/);
  assert.match(briefing, /Look for `Unwritten:` lines in the latest Daily Log entries/);
});

test('reconciliation reports board gaps and says none logged when only Notion was checked', () => {
  assert.match(engage, /applied jobs that are missing from the board/i);
  assert.match(engage, /only Notion was checked, say 'none logged'/);
  const levelup = readFileSync(new URL('../plugins/the-system-player/skills/levelup/SKILL.md', import.meta.url), 'utf8');
  assert.match(levelup, /an application in the Battle Log with no Quest Board row/);
});
