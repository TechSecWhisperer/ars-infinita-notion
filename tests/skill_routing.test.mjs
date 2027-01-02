// The boot card carries the routing rule for plain-language messages. These
// tests read the rule and its table from the card itself. They prove that the
// table is complete and unambiguous, not that a model obeys it: that is what
// the behavior evaluation is for.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const repo = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, repo), 'utf8');
const skillPath = (name) => `plugins/the-system-player/skills/${name}/SKILL.md`;

const card = read('plugins/the-system-player/references/boot-card.md');
const commands = read('docs/COMMANDS.md');

// The text under a heading, up to the next heading of the same or a higher level.
function section(text, heading) {
  const lines = text.split('\n');
  const start = lines.findIndex((l) => l === heading);
  assert.notEqual(start, -1, `section "${heading}" is missing`);
  const level = heading.match(/^#+/)[0].length;
  const next = lines.findIndex((l, i) => i > start && /^#+ /.test(l) && l.match(/^#+/)[0].length <= level);
  return lines.slice(start + 1, next === -1 ? undefined : next).join('\n');
}

const rule = () => section(card, '## Routing rule (every turn)');

function step(number) {
  const line = rule().split('\n').find((l) => l.startsWith(`${number}. `));
  assert.ok(line, `routing rule has no step ${number}`);
  return line;
}

function routes() {
  const rows = section(card, '### Live-quest routes').split('\n').filter((l) => l.startsWith('| `/'));
  assert.ok(rows.length > 0, 'the routing table has no rows');
  return rows.map((row) => {
    const [skill, , cues] = row.split('|').slice(1, -1).map((cell) => cell.trim());
    return {
      skill: skill.replace(/[`/]/g, ''),
      cues: [...cues.matchAll(/"([^"]+)"/g)].map((m) => normalize(m[1])),
    };
  });
}

const normalize = (s) => ` ${s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim()} `;

// Every skill with a cue in the message. An empty list is a no-match.
const match = (message) =>
  routes().filter(({ cues }) => cues.some((cue) => normalize(message).includes(cue))).map(({ skill }) => skill);

// The public catalog, generated from the skills, says which commands work a quest.
const liveQuestCommands = ['## Chasing a role', '## Writing things'].flatMap((heading) =>
  [...section(commands, heading).matchAll(/^\| `\/([a-z]+)` \|/gm)].map((m) => m[1]));

test('the routing table covers every live-quest command, once each', () => {
  assert.ok(liveQuestCommands.length > 0, 'no live-quest commands read from docs/COMMANDS.md');
  assert.deepEqual(routes().map((r) => r.skill).sort(), [...liveQuestCommands].sort());
});

test('every route names a skill that exists and has at least one cue', () => {
  for (const { skill, cues } of routes()) {
    assert.ok(existsSync(new URL(skillPath(skill), repo)), `/${skill} has no SKILL.md`);
    assert.match(read(skillPath(skill)), new RegExp(`^name: ${skill}$`, 'm'));
    assert.ok(cues.length > 0, `/${skill} has no cues`);
  }
});

const messages = [
  ['What is the status of my quest for Cloud Architect at Google?', 'quest'],
  ['Found a role at Northwind that looks interesting, here is the link', 'quest'],
  ['Where am I on the Contoso thing?', 'quest'],
  ['Honestly, how good a fit am I for the analyst job?', 'appraise'],
  ['Is the Contoso job even worth applying for?', 'appraise'],
  ['Can you research Northwind before I talk to them?', 'scout'],
  ['I want to go all in on the Northwind job', 'raid'],
  ['Done! I applied to Contoso this morning', 'engage'],
  ['Just submitted my application for the analyst job', 'engage'],
  ['I finally heard back from Contoso, they want a call on Tuesday', 'report'],
  ['Northwind rejected me', 'report'],
  ['Contoso went quiet months ago, can we give it another shot?', 'respawn'],
  ['What’s due this week?', 'grind'],
  ['Which of my applications are going stale?', 'grind'],
  ['I need a cover letter for the Northwind job', 'forge'],
  ['Can you tailor my CV for Contoso?', 'armor'],
  ['This draft is too robotic, fix it please', 'ghost'],
  ['I messaged the recruiter at Northwind yesterday, here is the text', 'log'],
];

test('plain-language messages map to exactly the expected skill', () => {
  for (const [message, skill] of messages) assert.deepEqual(match(message), [skill], message);
  assert.deepEqual([...new Set(messages.map(([, skill]) => skill))].sort(), [...liveQuestCommands].sort(),
    'every live-quest command needs a sample message');
});

test('no-match messages map to saying no skill fits and logging the gap', () => {
  for (const message of [
    'Book me a train to the Contoso office',
    'Translate this job advert into French',
    'Work out my tax on the new pay',
  ]) assert.deepEqual(match(message), [], message);

  const noMatch = step(5);
  assert.match(noMatch, /When no skill fits, say so and log the gap/);
  assert.match(noMatch, /neither the table nor the roster fits/);
  assert.match(noMatch, /tell the player plainly that no skill fits/);
  assert.match(noMatch, /Add a System Log row: Type `Open Question`, Status `Open`/);
  assert.match(noMatch, /Raised By `Agent`, today's Date/);
});

test('the boot card requires a route re-check on every turn', () => {
  assert.match(rule(), /binds on every message, early or late in a long chat/);
  assert.match(step(1), /Re-check the route each turn/);
  assert.match(step(1), /Before replying, match the newest message/);
});

test('the boot card requires invoking the skill, not only reading it, before the reply', () => {
  assert.match(step(2), /Invoke the skill before you reply/);
  assert.match(step(2), /follow all its required steps/);
  assert.match(step(2), /Reading, quoting or remembering a SKILL\.md is not invoking it/);
});

test('the boot card requires a one-line skill notice', () => {
  assert.match(step(3), /Name the skill in one short line/);
});

test('every live-quest SKILL.md directs the agent to load the boot card', () => {
  for (const skill of liveQuestCommands) {
    assert.match(read(skillPath(skill)), /Read the shared boot card `[^`]*references\/boot-card\.md` first/, `/${skill}`);
  }
});

test('docs/COMMANDS.md still tells players that plain language works', () => {
  assert.ok(commands.includes('Type the slash command, or just say what you want in plain language — the System understands both.'));
});
