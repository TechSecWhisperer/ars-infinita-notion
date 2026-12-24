import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const dir = 'plugins/the-system-player/skills/armor/references/';
const files = ['RESUME-LIBRARY.md', 'EXPORT-TEMPLATE.md'];
const months = '(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\\.?';
const dateLed = new RegExp(`^\\s*[-*+]\\s+(?:since|from|until|to)?\\s*(?:${months}\\s+)?\\d{4}\\b|^\\s*[-*+]\\s+(?:since|from|until)\\s+${months}`, 'i');

for (const name of files) {
  test(`${name} has no date-led bullets`, () => {
    const lines = readFileSync(dir + name, 'utf8').split('\n');
    const bad = lines.filter((l) => dateLed.test(l));
    assert.deepEqual(bad, []);
  });
}

test('armor SKILL.md states the date-placement rule and its reasoning', () => {
  const skill = readFileSync('plugins/the-system-player/skills/armor/SKILL.md', 'utf8');
  assert.match(skill, /Dates only on role header lines/);
  assert.match(skill, /Why: a parser treats a date at the start of a line as a role boundary/);
});
