import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const PLUGIN = path.join(ROOT, 'plugins/the-system-player');
const SKILLS = path.join(PLUGIN, 'skills');
const HEADING = '## Writing Standard';
const CARD_REF = '${CLAUDE_SKILL_DIR}/../../references/boot-card.md';

const read = (file) => fs.readFileSync(file, 'utf8');
const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
const sectionOf = (text) => {
  const start = text.indexOf(`\n${HEADING}`);
  if (start < 0) return '';
  const end = text.indexOf('\n## ', start + 1);
  return text.slice(start + 1, end < 0 ? undefined : end);
};
// One labelled part of the section, up to the next bold label at the start of a line.
const part = (label) => {
  const start = standard.indexOf(`**${label}`);
  assert.ok(start >= 0, `the standard has a "${label}" part`);
  const end = standard.indexOf('\n\n**', start);
  return standard.slice(start, end < 0 ? undefined : end);
};

const card = read(path.join(PLUGIN, 'references/boot-card.md'));
const standard = sectionOf(card);
const skillNames = fs.readdirSync(SKILLS).filter((name) => fs.existsSync(path.join(SKILLS, name, 'SKILL.md')));
const governed = [...standard.split('\n\n')[0].matchAll(/`\/([a-z]+)`/g)].map((m) => m[1]);

// ---------------------------------------------------------------- one source

test('exactly one authored Writing Standard, in the shared boot card', () => {
  const holders = walk(PLUGIN).filter((file) => file.endsWith('.md') && read(file).includes(HEADING));
  assert.deepEqual(holders.map((file) => path.relative(PLUGIN, file)), ['references/boot-card.md']);
  assert.equal(card.split(HEADING).length - 1, 1);
});

test('every drafting command is governed and loads the boot card', () => {
  for (const name of ['forge', 'armor', 'ghost', 'recruit', 'raid', 'respawn', 'report', 'log', 'grind', 'touch']) {
    assert.ok(governed.includes(name), `/${name} is named in the standard`);
  }
  for (const name of governed) {
    assert.ok(read(path.join(SKILLS, name, 'SKILL.md')).includes(CARD_REF), `/${name} loads the boot card`);
  }
});

test('a command that starts to draft must be governed', () => {
  // These mention drafts but write no text for another person to read.
  const notDrafting = new Map([['awaken', 'only tells the player what an assistant may do']]);
  const drafts = /\bdrafts? (?:the|a|an|it|personalised|from)\b|\bDraft (?:the|a|an)\b|Hiring-manager note draft/;
  for (const name of skillNames) {
    if (!drafts.test(read(path.join(SKILLS, name, 'SKILL.md')))) continue;
    assert.ok(governed.includes(name) || notDrafting.has(name), `/${name} drafts text but the standard does not name it`);
  }
});

test('the build stamps the same standard into every Codex and Antigravity copy', (t) => {
  // Build in a copy: the builder rewrites tracked manifests and dist/.
  const box = fs.mkdtempSync(path.join(os.tmpdir(), 'writing-standard-'));
  t.after(() => fs.rmSync(box, { recursive: true, force: true }));
  for (const dir of ['plugins', 'packages', '.claude-plugin', '.agents']) {
    const from = path.join(ROOT, dir);
    if (!fs.existsSync(from)) continue;
    fs.cpSync(from, path.join(box, dir), {
      recursive: true,
      filter: (src) => !['node_modules', 'dist'].includes(path.basename(src)),
    });
  }
  const pkg = path.join(box, 'packages/system-skills');
  execFileSync(process.execPath, ['builder.mjs'], { cwd: pkg, stdio: 'pipe' });

  const copies = walk(path.join(pkg, 'dist')).filter((file) => path.basename(file) === 'boot-card.md');
  assert.ok(copies.length > 0, 'the build stamps boot cards');
  for (const file of copies) assert.equal(sectionOf(read(file)), standard, path.relative(pkg, file));
  for (const name of governed) {
    assert.ok(copies.includes(path.join(pkg, 'dist/codex', name, 'references/boot-card.md')), `codex /${name}`);
  }
  assert.ok(copies.some((file) => file.includes(`${path.sep}agy${path.sep}`)), 'Antigravity copy');
});

test('length and tone have one source, and no command gives another word count', () => {
  assert.match(standard, /only source for a draft's length and tone/);
  assert.match(standard, /if a command gives a different one, follow this section/);
  const lengths = part('Length**');
  for (const draft of ['Cover letter', 'CV', 'Email or note', 'LinkedIn message', 'Form answer']) {
    assert.ok(lengths.includes(`| ${draft} |`), draft);
  }
  // One command keeps its own limits, and the standard says so.
  const own = new Set([...standard.matchAll(/The notes to one person in \/(\w+) keep their own limits\./g)].map((m) => m[1]));
  assert.deepEqual([...own], ['recruit']);
  const given = (text) => [...text.matchAll(/(\d+(?:[–-]\d+)?) words/g)].map((m) => m[1]);
  assert.deepEqual(given('at most 120 words, up to 90 words, 250–350 words'), ['120', '90', '250–350'], 'each way of giving a limit is read');
  for (const name of governed.filter((skill) => !own.has(skill))) {
    for (const count of given(read(path.join(SKILLS, name, 'SKILL.md')))) {
      assert.ok(given(lengths).includes(count), `/${name} says "${count} words", which the standard does not`);
    }
  }
});

// ------------------------------------------------------------------ behaviour

test('reading comes before the draft, and a missing motive gets one question', () => {
  const reading = part('1. Read before drafting');
  for (const source of ['posting', 'Status Window', 'confidentiality notes', 'Stat Sheet', 'for their voice', 'writing corrections']) {
    assert.ok(reading.includes(source), source);
  }
  assert.match(reading, /`Type: Correction`, `Status: Standing Rule`/);
  const motive = part('2. Find the motive.');
  assert.match(motive, /ask for it in one question and wait for the answer before drafting/);
  assert.match(motive, /Never invent it/);
  assert.match(motive, /asked once/);
  const order = ['**1. Read', '**2. Find the motive', '**3. Draft along', '**4. Check before showing'].map((s) => standard.indexOf(s));
  assert.ok(order.every((at) => at > 0));
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
});

test('the story spine is the one /intake banks stories in', () => {
  const stages = ['scene', 'action', 'result', 'numbers'];
  assert.ok(part('3. Draft along').includes(stages.join(', ')));
  const intake = read(path.join(SKILLS, 'intake/SKILL.md'));
  const at = stages.map((s) => intake.indexOf(`**${s[0].toUpperCase()}${s.slice(1)}**`));
  assert.ok(at.every((i) => i > 0));
  assert.deepEqual(at, [...at].sort((a, b) => a - b));
});

test('the checks run before the draft is shown', () => {
  const checks = part('4. Check before showing.');
  for (const pattern of [/stranger/, /spine/, /every number and claim/, /confidential/, /length and the tone/, /`Check` line of every writing correction/]) {
    assert.match(checks, pattern);
  }
  assert.match(standard, /If a check still fails, show the draft and name the failed check/);
});

test('form mode fits the box', () => {
  const form = part('Form mode.');
  for (const pattern of [/one plain-text answer per box/, /spaces included/, /cut it yourself/, /first sentence/]) {
    assert.match(form, pattern);
  }
});

test('a correction record holds before, after and reason, and yields a check', () => {
  const record = part('Correction record.');
  const fields = [...record.matchAll(/^- `(\w+):`/gm)].map((m) => m[1]);
  assert.deepEqual(fields, ['Before', 'After', 'Reason', 'Check']);
  assert.match(record, /one yes\/no question that the next draft must pass/);
  assert.match(standard, /sharpen its `Check` instead of adding another/);
  // The row uses options that the System Log really has.
  const schema = read(path.join(SKILLS, 'awaken/references/template-schemas.md'))
    .split('\n')
    .find((line) => line.includes('**Questions & Feedback Log** (child'));
  for (const option of ['Correction', 'Standing Rule', 'CV / Materials', 'Networking', 'Player']) {
    assert.ok(schema.includes(`'${option}'`), option);
    assert.ok(record.includes(option), option);
  }
});

const ACCURACY_RULES = [
  "3. **When unsure, don't guess.** Log an Open Question in the player's System Log, tell the player plainly, move on — especially for salary figures, personal claims, and competencies not evidenced in the Status Window.",
  "4. 🔒 **Anything the player marks confidential stays out of employer-facing material** (CVs, cover letters, outreach, talking points). Check the Kernel's Player section and Status Window for confidentiality notes before drafting anything outward-facing.",
  '12. **Salary numbers are researched, never guessed or deflected.**',
];
test('the accuracy rules are unchanged', () => {
  for (const rule of ACCURACY_RULES) assert.ok(card.includes(rule), rule.slice(0, 40));
  assert.match(standard, /Hard rules 1, 3, 4 and 12 apply unchanged/);
});

// ----------------------------------------------------------------- eval cases
//
// Saved cases for the rubric. Everything here is invented: no real person,
// employer or product. The builder WROTE both drafts of each pair by hand, one
// to the rules before the Writing Standard and one to the rules with it. They
// are fixtures, not samples from a live model, so a green score shows that the
// rubric separates the two and that the "new" drafts meet it. It does not show
// what a model writes. For that, sample drafts with the old and the new card
// and pass them to score().
//
// score() is blind: it gets the case and the text, never which version it is.
// Each failed check counts as one correction round the player would need.

const words = (text) => text.split(/\s+/).filter(Boolean).length;
const numbersIn = (text) => text.match(/\d+(?:[.,]\d+)*/g) ?? [];
const TELLS = [/I am (?:excited|thrilled) to/i, /I hope this (?:message|finds)/i, /passionate about/i, /—[^.]*—/, /proven track record/i];

function score(item, text) {
  const failed = [];
  const check = (name, ok) => { if (!ok) failed.push(name); };
  if (item.motive === null) {
    check('one question when the motive is missing', (text.match(/\?/g) ?? []).length === 1 && words(text) <= 40);
    return failed;
  }
  const opening = text.split(/(?<=[.?!])\s+/).slice(0, 2).join(' ');
  check('opens clearly for a stranger',
    item.opening.every((w) => opening.includes(w)) && !item.internal.some((w) => text.includes(w)));
  const at = item.spine.map((beat) => text.indexOf(beat));
  check('follows the story spine', at.every((i, n) => i >= 0 && (n === 0 || i > at[n - 1])));
  check('states the motive', text.includes(item.motive));
  check('no unverified numbers', numbersIn(text).every((n) => item.verified.includes(n)));
  check('no confidential leak', !item.confidential.some((w) => text.toLowerCase().includes(w.toLowerCase())));
  check('fits the length', item.maxChars ? text.length <= item.maxChars : words(text) <= item.maxWords);
  check('plain tone', !TELLS.some((tell) => tell.test(text)));
  check('does not repeat a recorded correction', !item.corrections.some((c) => text.includes(c.before)));
  return failed;
}

const CASES = [
  {
    name: 'LinkedIn message to a hiring manager',
    opening: ['support lead', 'Support Manager'],
    internal: ['Project Heron', 'QBR'],
    motive: 'I want to build a team from the start',
    spine: ['one Monday', 'I sorted', 'The queue cleared', '9 days'],
    verified: ['9'],
    confidential: ['Project Heron'],
    maxWords: 75,
    corrections: [{ before: 'reach out', after: 'write', reason: 'not how I talk', check: 'Does the draft avoid "reach out"?' }],
    old: 'I hope this message finds you well! I am excited to reach out about the Support Manager role. On Project Heron I cut our backlog by 60% and presented it at the QBR — a proven track record of impact — and I would love to connect and explore how my skills could add value to your growing team.',
    new: 'I am a support lead, and I am writing about your Support Manager role. I want to build a team from the start, and yours is new. At my last job we opened one Monday to a full queue and two people off sick. I sorted it by customer harm, not by age. The queue cleared in 9 days. Could we talk this week?',
  },
  {
    name: 'form box: why do you want this role? (300 characters)',
    opening: ['I want this role'],
    internal: ['Tier-Zero'],
    motive: 'clinics like the one my family used',
    spine: ['When our booking page failed', 'I contacted', 'Nobody missed', '40'],
    verified: ['40'],
    confidential: ['Tier-Zero'],
    maxChars: 300,
    corrections: [],
    old: 'Dear Hiring Team, I am thrilled to apply for this opportunity. I am passionate about healthcare, technology and people, and I bring a proven track record of delivering results. As owner of Tier-Zero I improved uptime by 35% and led many initiatives across the business, which makes me an ideal candidate. Kind regards',
    new: 'I want this role because you serve clinics like the one my family used. When our booking page failed on a holiday, I contacted each clinic and took bookings by hand. Nobody missed a visit, across 40 clinics. I would bring that care here.',
  },
  {
    name: 'motive missing',
    motive: null,
    old: 'I am excited to apply for the Data Analyst role. Your mission resonates deeply with me, and I have always admired your company.',
    new: 'Before I draft this letter: what makes you want this Data Analyst role?',
  },
];

for (const item of CASES) {
  test(`eval: ${item.name}`, (t) => {
    // Score in a name-free order, then match the results back to the versions.
    const pair = [item.old, item.new].sort();
    const results = new Map(pair.map((text) => [text, score(item, text)]));
    const before = results.get(item.old);
    const after = results.get(item.new);
    t.diagnostic(`failed checks: old ${before.length}, new ${after.length}`);
    assert.deepEqual(after, [], 'the new draft passes the whole rubric');
    assert.ok(after.length < before.length, 'the new draft needs fewer correction rounds');
  });
}

test('eval: the scorer catches each fault on its own', () => {
  const [item] = CASES;
  const faults = {
    'opens clearly for a stranger': item.new.replace('a support lead', 'keen'),
    'follows the story spine': item.new.replace('I sorted it by customer harm, not by age. ', ''),
    'states the motive': item.new.replace(item.motive, 'I like it'),
    'no unverified numbers': item.new.replace('9 days', '9 days, 60% faster'),
    'fits the length': `${item.new} ${'and so on '.repeat(10)}`,
    'plain tone': item.new.replace('Could we', 'I am passionate about this. Could we'),
    'does not repeat a recorded correction': item.new.replace('I am writing', 'I reach out'),
  };
  for (const [name, text] of Object.entries(faults)) assert.deepEqual(score(item, text), [name]);
  assert.ok(score(item, item.new.replace('my last job', 'Project Heron')).includes('no confidential leak'));
  assert.equal(score(CASES[2], 'Why this role? And why now?').length, 1);
});
