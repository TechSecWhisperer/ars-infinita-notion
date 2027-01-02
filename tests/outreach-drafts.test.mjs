import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const skill = readFileSync(
  new URL('../plugins/the-system-player/skills/recruit/SKILL.md', import.meta.url),
  'utf8',
);

// The approved wording, pinned word for word. Change it only together with an approved change of the skill.
const DESCRIPTION =
  'description: Logs new people the player met (usually at an event) into Hunter Network, researches each from public sources, and drafts personalised follow-ups on a schedule. Use when the player says "at [event] I met...", "I connected with these people", "add these contacts", or "/recruit [names + notes]". Also drafts outreach to one person, such as an introduction, a request for a referral, or a note to learn from someone ("write a cold note to X", "ask Y to refer me", "I want to learn from Z").';

const SECTION = [
  '## Outreach drafts',
  '',
  'Use this part when the player asks for a note to one person. Steps 1 to 6 above are for new contacts that the player met; here only the parts named below apply.',
  '',
  '1. **Pick one mode.** If the request fits two, ask which one.',
  '   - **Introduction**: a first note to a recruiter or hiring manager.',
  '   - **Referral**: a request to a contact to refer the player.',
  '   - **Learning**: the player wants advice or a conversation, not a job. Ask which skills or topics they want to learn about.',
  '2. **Research the recipient** with step 2 above, in every mode, including its rule for a page that cannot be read. Name the public post or page that each fact comes from. Never invent a post, a role or a fact about the recipient.',
  '3. **Compare only with the player\'s record**: the Status Window and the Stat Sheet. Name a gap; do not fill it.',
  '4. **Write the draft**: at most 120 words for Introduction and Referral, at most 90 for Learning. One clear request, plain and specific, no flattery, no emoji.',
  '5. **Ghost pass (mandatory).** Apply the /ghost rewrite before the player sees the draft. Then count the words again and keep the limit.',
  '6. **Show the exact text and the recipient, and ask for approval.** Approval is for that text and that recipient only. If either changes, ask again.',
  '7. **Never send it.** The player sends it, and then logs it with /log.',
  '',
  'An outreach draft creates no quest and no application, in any mode, and it earns no XP. A recipient who is not in Hunter Network yet is added with step 1 only when the player says yes; then the usual +25 and the follow-up ladder apply.',
].join('\n');

// From the heading to the next heading of the same level, or to the end of the file.
const start = skill.indexOf('## Outreach drafts\n');
const next = skill.indexOf('\n## ', start + 1);
const section = start < 0 ? '' : skill.slice(start, next < 0 ? undefined : next).trimEnd();
const step = (number) => section.split('\n').find((line) => line.startsWith(`${number}. `)) ?? '';

test('/recruit has the approved description', () => {
  const lines = skill.split('---\n')[1].split('\n').filter((line) => line.startsWith('description:'));
  assert.deepEqual(lines, [DESCRIPTION]);
});

test('/recruit has the approved "Outreach drafts" section, once and whole', () => {
  assert.equal(skill.split('## Outreach drafts').length, 2);
  assert.equal(section, SECTION);
});

test('outreach drafts have three modes, each with its word limit', () => {
  const modes = [...section.matchAll(/^ {3}- \*\*(\w+)\*\*: /gm)].map((match) => match[1]);
  assert.deepEqual(modes, ['Introduction', 'Referral', 'Learning']);
  assert.match(step(4), /at most 120 words for Introduction and Referral, at most 90 for Learning\./);
});

test('outreach drafts need the ghost pass and a recount, then approval, and are never sent', () => {
  assert.match(step(5), /\*\*Ghost pass \(mandatory\)\.\*\* Apply the \/ghost rewrite before the player sees the draft\./);
  assert.match(step(5), /Then count the words again and keep the limit\./);
  assert.match(step(6), /Show the exact text and the recipient, and ask for approval\./);
  assert.match(step(6), /that text and that recipient only\. If either changes, ask again\./);
  assert.match(step(7), /\*\*Never send it\.\*\*/);
});

test('an outreach draft earns nothing; only an added contact earns the usual +25', () => {
  assert.match(section, /An outreach draft creates no quest and no application, in any mode, and it earns no XP\./);
  assert.match(section, /added with step 1 only when the player says yes; then the usual \+25 and the follow-up ladder apply\./);
  // No other reward is named in the section.
  assert.deepEqual(section.match(/\+\d+/g), ['+25']);
});
