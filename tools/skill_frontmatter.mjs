// Checks that a skill's frontmatter is YAML every skill loader can read.
//
// The header of a SKILL.md is YAML. A plain (unquoted) value that contains ": " or " #", or that
// starts with a YAML indicator, is not valid YAML, and an app that parses the header strictly
// fails to load the skill. Our own lenient reader accepts such a header, so this check is stricter
// than any reader: it allows only flat `key: value` lines whose value is a safe plain scalar or a
// closed quoted string.
//
// Exported: skillFrontmatterProblems(text) -> array of problem strings (empty = the header is fine).

import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const KEY_LINE = /^([A-Za-z0-9_-]+):(?:\s(.*))?$/;
const INDICATOR_START = /^[[\]{}&*!|>'"%@`,?#-]/;

function plainScalarProblem(value) {
  if (value.includes(': ') || value.endsWith(':')) return 'an unquoted value contains ": "; quote it or reword it';
  if (value.includes(' #')) return 'an unquoted value contains " #"; quote it or reword it';
  if (INDICATOR_START.test(value)) return 'an unquoted value starts with a YAML indicator character; quote it';
  return null;
}

function quotedProblem(value) {
  const quote = value[0];
  if (value.length < 2 || !value.endsWith(quote)) return 'a quoted value is not closed on the same line';
  const inner = value.slice(1, -1);
  if (quote === "'" && /(^|[^'])'([^']|$)/.test(inner)) return "a single-quoted value has an unescaped ' inside";
  if (quote === '"' && /(^|[^\\])"/.test(inner)) return 'a double-quoted value has an unescaped " inside';
  return null;
}

export function skillFrontmatterProblems(raw) {
  const text = String(raw).replace(/^﻿/, '');
  if (!text.startsWith('---\n') && !text.startsWith('---\r\n')) return ['the file does not start with a --- header'];
  const end = text.indexOf('\n---', 3);
  if (end === -1) return ['the --- header is not closed'];
  const block = text.slice(text.indexOf('\n') + 1, end);
  const problems = [];
  const seen = new Set();
  block.split(/\r?\n/).forEach((line, index) => {
    if (!line.trim()) return;
    const where = `header line ${index + 1}`;
    const match = KEY_LINE.exec(line);
    if (!match) { problems.push(`${where}: not a flat "key: value" line`); return; }
    if (seen.has(match[1])) problems.push(`${where}: duplicate key "${match[1]}"`);
    seen.add(match[1]);
    const value = (match[2] || '').trim();
    if (!value) return;
    const problem = value[0] === '"' || value[0] === "'" ? quotedProblem(value) : plainScalarProblem(value);
    if (problem) problems.push(`${where} (${match[1]}): ${problem}`);
  });
  return problems;
}

// Every SKILL.md under <root>/plugins/<plugin>/skills/<skill>/.
export function skillFiles(root) {
  const plugins = join(root, 'plugins');
  if (!existsSync(plugins)) return [];
  const files = [];
  for (const plugin of readdirSync(plugins, { withFileTypes: true })) {
    if (!plugin.isDirectory()) continue;
    const skills = join(plugins, plugin.name, 'skills');
    if (!existsSync(skills)) continue;
    for (const skill of readdirSync(skills, { withFileTypes: true })) {
      const file = join(skills, skill.name, 'SKILL.md');
      if (skill.isDirectory() && existsSync(file)) files.push(file);
    }
  }
  return files.sort();
}

export function checkSkillHeaders(root) {
  return skillFiles(root)
    .map((file) => ({ file, problems: skillFrontmatterProblems(readFileSync(file, 'utf8')) }))
    .filter((entry) => entry.problems.length);
}
