import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const skill = readFileSync(
  new URL('../plugins/the-system-player/skills/armor/SKILL.md', import.meta.url),
  'utf8',
);
const section = skill.split('## ATS parse lint and parse events')[1]?.split('\n## ')[0] ?? '';

test('armor defines the ATS parse lint section', () => {
  assert.ok(section.length > 0);
});

test('lint flags multi-column layout, non-standard headings and ambiguous dates', () => {
  assert.match(section, /multi-column layout/);
  assert.match(section, /non-standard headings/);
  assert.match(section, /ambiguous date formats/);
});

test('parse event records ATS, field, parsed value, CV value and cause, reported same turn', () => {
  assert.match(section, /ATS vendor, field, parsed value, CV value, probable cause/);
  assert.match(section, /in the same turn/);
});

test('ledger aggregates per vendor for /levelup', () => {
  assert.match(section, /aggregate by ATS vendor/);
  assert.match(section, /\/levelup/);
});
