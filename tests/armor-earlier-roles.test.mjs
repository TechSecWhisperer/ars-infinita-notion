import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const template = readFileSync(
  new URL('../plugins/the-system-player/skills/armor/references/EXPORT-TEMPLATE.md', import.meta.url),
  'utf8',
);
const skill = readFileSync(
  new URL('../plugins/the-system-player/skills/armor/SKILL.md', import.meta.url),
  'utf8',
).replace(/\s+/g, ' ');

function section(heading) {
  const start = template.indexOf(`## ${heading}`);
  assert.notEqual(start, -1, `missing section: ${heading}`);
  const next = template.indexOf('\n## ', start + 1);
  return template.slice(start, next === -1 ? undefined : next).replace(/\s+/g, ' ');
}

test('earlier roles each get their own exact ledger title', () => {
  const body = section('Earlier roles and titles');
  assert.match(body, /each earlier role as its own entry/);
  assert.match(body, /exact ledger title/);
  assert.match(body, /Never merge/);
});

test('title fields require reading the ledger and forbid composing a title', () => {
  const body = section('Earlier roles and titles');
  assert.match(body, /Read the Experience Ledger/);
  assert.match(body, /ATS title field/);
  assert.match(body, /Never compose/);
});

test('armor SKILL.md requires reading the ledger and forbids composing a title', () => {
  assert.match(skill, /read the Experience Ledger/);
  assert.match(skill, /ATS title field/);
  assert.match(skill, /each earlier role as its own entry, with its title exactly as listed there/);
  assert.match(skill, /Never compose/);
});
