import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const skill = readFileSync(
  new URL('../plugins/the-system-player/skills/appraise/SKILL.md', import.meta.url),
  'utf8',
);

test('requires a full read of Status Window, Story Bank and Stat Sheet before any fit score', () => {
  assert.match(
    skill,
    /Read the whole Status Window, Story Bank and Stat Sheet before giving any fit score/,
  );
});

test('puts strengths before gaps', () => {
  assert.match(skill, /strongest true evidence \(strengths\) before gaps/);
});

test('keeps non-reporting leadership in its own category', () => {
  assert.match(skill, /separate non-reporting leadership category/);
  assert.match(skill, /led projects, account ownership, hiring panels/);
});

test('bars claiming unstated reporting lines, team sizes or outcomes', () => {
  assert.match(
    skill,
    /Never claim a reporting line, team size or outcome the profile doesn't state/,
  );
});

test('keeps the cited fit-score rule', () => {
  assert.match(
    skill,
    /Match the URL to a Quest Board entry, read the Status Window and Stat Sheet, then write an N\/10 fit score with one line per gap and the Stat Sheet talking points\./,
  );
});
