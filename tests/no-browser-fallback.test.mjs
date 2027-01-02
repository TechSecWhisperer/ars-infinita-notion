import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) =>
  readFileSync(new URL(`../plugins/the-system-player/${path}`, import.meta.url), 'utf8');
const card = read('references/boot-card.md');
const browse = read('skills/browse/SKILL.md');
const vitals = read('skills/vitals/SKILL.md');

const ASKS_FOR_TEXT = /\bpaste the page text\b/i;

// The one line of `text` that starts with `start`.
function lineStarting(text, start) {
  const found = text.split('\n').filter((line) => line.trimStart().startsWith(start));
  assert.equal(found.length, 1, `expected one line that starts with: ${start}`);
  return found[0];
}

// The words between the double quotes: what the player gets to read.
function quoted(text) {
  const match = text.match(/"([^"]+)"/);
  assert.ok(match, `no quoted words in: ${text}`);
  return match[1];
}

function cardQuote() {
  const lines = card.split('\n');
  const intro = lines.findIndex((line) =>
    line.startsWith('`/browse` says so plainly and offers the fallback when there is no browser'),
  );
  assert.ok(intro >= 0, 'the boot card introduces the no-browser words');
  assert.ok(lines[intro + 1].startsWith('> "'), 'the quoted words follow the introduction');
  return quoted(lines[intro + 1]);
}

const browseQuote = () => quoted(lineStarting(browse, '- **`no browser`**'));

for (const [name, words] of [
  ['boot card', cardQuote],
  ['browse skill', browseQuote],
]) {
  test(`${name}: with no browser, the player is asked for the page text only`, () => {
    assert.match(words(), ASKS_FOR_TEXT);
    assert.doesNotMatch(words(), /desktop/i);
    assert.doesNotMatch(words(), /agent-browser/i);
  });
}

test('boot card and browse skill give the player the same words', () => {
  assert.equal(browseQuote(), cardQuote());
});

test('vitals skill: the app-only example asks for the page text and names no desktop', () => {
  const example = vitals
    .split('\n')
    .filter((line) => line.startsWith('> `[VITALS]`') && line.includes('app-only'));
  assert.equal(example.length, 1, 'one app-only example');
  assert.match(example[0], /agent-browser ❌ not available/);
  assert.match(example[0], ASKS_FOR_TEXT);
  assert.doesNotMatch(example[0], /desktop/i);
});

test('the browser check of the skills stays in place', () => {
  const probe = lineStarting(browse, "1. **Probe, don't assume.**");
  assert.ok(probe.includes('`agent-browser doctor --json`'));
  assert.ok(probe.includes('`agent-browser doctor --fix`'));
  assert.ok(lineStarting(vitals, '2. **agent-browser**').includes("run `/browse`'s step-1 probe"));
});
