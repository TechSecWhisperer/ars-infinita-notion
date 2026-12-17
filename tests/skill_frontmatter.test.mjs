import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative } from 'node:path';
import { checkSkillHeaders, skillFiles, skillFrontmatterProblems } from '../tools/skill_frontmatter.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const header = (lines) => `---\n${lines.join('\n')}\n---\n\nBody.\n`;

test('every shipped skill has a header any YAML reader can load', () => {
  assert.ok(skillFiles(root).length > 0, 'no skills found');
  const bad = checkSkillHeaders(root).map(({ file, problems }) => `${relative(root, file)}: ${problems.join('; ')}`);
  assert.deepEqual(bad, []);
});

test('an unquoted description with ": " is refused (the v2.0.27 /report header)', () => {
  const problems = skillFrontmatterProblems(header(['name: report', 'description: Logs a reply. Not for a message the player sent: that goes to /log.']));
  assert.equal(problems.length, 1);
  assert.match(problems[0], /description.*": "/);
});

test('the same text quoted, or reworded, is accepted', () => {
  assert.deepEqual(skillFrontmatterProblems(header(['name: report', 'description: "Logs a reply. Not for a sent message: that goes to /log."'])), []);
  assert.deepEqual(skillFrontmatterProblems(header(['name: report', 'description: Logs a reply. Not for a sent message, which goes to /log.'])), []);
});

test('other shapes a strict reader rejects are refused', () => {
  assert.equal(skillFrontmatterProblems(header(['name: x', 'description: Runs it #now'])).length, 1);
  assert.equal(skillFrontmatterProblems(header(['name: x', 'description: [draft] text'])).length, 1);
  assert.equal(skillFrontmatterProblems(header(['name: x', 'description: "unclosed'])).length, 1);
  assert.equal(skillFrontmatterProblems(header(['name: x', 'name: y'])).length, 1);
  assert.equal(skillFrontmatterProblems(header(['name: x', '  indented: y'])).length, 1);
  assert.equal(skillFrontmatterProblems('no header\n').length, 1);
  assert.equal(skillFrontmatterProblems('---\nname: x\n').length, 1);
});
