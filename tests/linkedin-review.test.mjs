import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const card = readFileSync(
  new URL('../plugins/the-system-player/references/boot-card.md', import.meta.url),
  'utf8',
);
const browse = readFileSync(
  new URL('../plugins/the-system-player/skills/browse/SKILL.md', import.meta.url),
  'utf8',
);
const section = card.slice(card.indexOf('**LinkedIn profile review.**'));
const rule = section.slice(0, section.indexOf('###'));

test('boot card hands live pages to /browse as the single probe point', () => {
  assert.match(
    card,
    /they hand it to `\/browse` rather than opening one themselves, so there is one place that probes and one place that can be wrong/,
  );
});

test('LinkedIn review rule covers audit, limits, safety, approval, fallback and logging', () => {
  assert.ok(rule.length > 0, 'rule section present');
  assert.match(rule, /`\/browse`/);
  assert.match(rule, /titles, dates and certifications against the Experience Ledger in the Status Window/);
  assert.match(rule, /character limits/);
  assert.match(rule, /no internal employer detail/);
  assert.match(rule, /explicit approval, one section at a time/);
  assert.match(rule, /copy-ready text/);
  assert.match(rule, /Log each applied change/);
});

test('browse skill carries the LinkedIn review behaviour', () => {
  const start = browse.indexOf('## LinkedIn profile review');
  assert.ok(start >= 0, 'section present in browse SKILL.md');
  const body = browse.slice(start, browse.indexOf('## Guardrails'));
  assert.match(body, /titles, dates and certifications against the Experience Ledger/);
  assert.match(body, /LinkedIn character limits/);
  assert.match(body, /no internal employer detail/);
  assert.match(body, /Write nothing to the profile without an explicit yes/);
  assert.match(body, /one section at a time/);
  assert.match(body, /copy-ready text/);
  assert.match(body, /Log\*\* each applied change in the System Log/);
});
