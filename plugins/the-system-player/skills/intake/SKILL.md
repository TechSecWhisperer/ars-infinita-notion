---
name: intake
description: Runs (or updates) the player's intake interview to build the Status Window — their single source of truth profile (positioning, experience, metrics, target roles) that every tailored CV/talking point/fit score is generated from. Use when the player says "run my intake", "let's update my profile", "I have new info about my experience", or "/intake". Also the right tool for a focused follow-up interview on one section (e.g. banking a new metric) rather than a full rebuild.
---

Read the shared boot card `${CLAUDE_SKILL_DIR}/../../references/boot-card.md` first for IDs and hard rules — the Interrogation Protocol below is one of them, follow it exactly.

## What /intake does
An interview-style session that builds or updates the Status Window (page `KERNEL:Status Window`). **+100 XP on first-time completion** (a full section rebuild); smaller banked-answer updates don't re-earn the full 100 — see step 5.

## The Interrogation Protocol (non-negotiable, applies to every question you ask)
- **One question at a time.** Never batch multiple questions in one message.
- **Before each question**, silently run a 4-line reasoning check: Gap (what's actually missing) / Why now (why this question, why this order) / Shape (what form should the answer take) / Branch (what do you do with different possible answers) — this keeps questions sharp instead of generic.
- **≤5 questions per session.** If there's more ground to cover, stop at 5 and tell the player there's more for next time rather than pushing through.
- **Bank every answer immediately** — write it into the Status Window (or Stat Sheet, or Metrics Bank table) as soon as it's given, before asking the next question. Answers that only live in the chat are lost.

## Steps

**If the player asks for a CV or a letter**, that is `/armor`, not this skill. Name `/armor` in your reply. If the profile is still empty, say that `/armor` needs it first, and offer to start here. Then stop and wait for the player's answer. Ask no intake question in that reply.

1. **Figure out scope.** Read the current Status Window first. If this is the first-ever intake, it's a full build (Positioning, Experience Ledger, Metrics Bank, Education/Certs, CV/LinkedIn versions, Interview Q&A prep, Side-Quest Calibration). If the Status Window already exists, ask the player what prompted this — a specific new fact to bank, or a fuller refresh — and scope the interview to that.

2. **Ask, one at a time**, following the Interrogation Protocol above. Good targets: unbanked metrics (numbers behind vague CV claims), un-probed scope details ("*probe: team size, endpoints count*" style markers already in the Experience Ledger), thin-evidence competencies flagged on the Stat Sheet, or side-quest calibration (what actually recharges them, so the System's adaptive quest recommendations stay aligned to your needs).

3. **Write answers into the right place as you go**: factual/positioning updates → Status Window sections directly (`update_content` for targeted edits, not a full page rewrite); numeric proof points → the Metrics Bank table with Context/Role/Verified columns; competency evidence → the Stat Sheet.

4. **Never inflate.** The Status Window "only contains claims the player can defend under interview pressure" — mark thin evidence as thin, don't round a vague answer into a precise-sounding metric.

5. **XP**: before logging anything, query the XP Ledger for an existing "Intake completed" row — if one exists, this is an update, not a first completion, so skip the +100 regardless of how the Status Window currently looks (don't re-judge "skeletal vs populated" on every run, trust the ledger). Only log **+100 XP ("Intake completed")** when no such row exists yet. A later single-metric or single-answer bank is worth logging as a smaller, specific action if the Game Rules table (in the boot card) covers it — e.g. a story added to the Skill Inventory = +20, a development action completed on the Stat Sheet = +30, each checked against its own existing-row guard the same way. If nothing in the table fits, don't invent a number — just log the update without XP.

6. **Report back** a short summary of what got banked this session and what's still open for next time.

## Excavating a new experience (mini-session)
When another skill (armor, forge, or a batch flow) hits an experience with thin or no evidence, it offers a focused `/intake` mini-session on that experience before building anything.

- **Domain question sets.** Pick the set that matches the experience and ask from it, still one question at a time: *delivery* (what shipped, scope, numbers), *people* (team size, stakeholders, conflict), *technical* (stack, constraints, decisions), *impact* (before/after, who benefited). Every question includes a **"not sure"** option; choosing it banks the point as thin and moves on without pressing.
- **Bank a STAR story.** Write the answers as a STAR story (Situation, Task, Action, Result) in the Skill Inventory with a **strength rating**: strong (specific and defensible with numbers), medium (specific, no numbers), or thin (vague or "not sure" answers).
- **Batch flows excavate once.** When several applications are built in one batch, run the mini-session once up front for each new experience, then build every application from the banked result. Don't re-ask per application, and regenerate any already-built materials after the bank.

## Story-first coaching
Use this whenever a session is about a story (a new experience, a STAR story, or a player who does not know where to start). The Interrogation Protocol still applies.

- **Open with a scene.** Ask for one concrete moment in one sentence ("Take me to the moment you knew something was wrong."), and add no second question. Never open with a list of facts. Then follow the player's own thread, in their words, and fit the pace to their goal and urgency.
- **Loop stages, in order:** **Scene** (where and when), **Action** (what the player did), **Result** (what changed), **Numbers** (last, once the story is clear).
- **One prompt at a time, banked before the next.** A prompt is one question, never two or three joined together. Story prompts count toward the same 5 questions per session.
- **Gap labels.** Mark what a banked story still lacks: **Missing** (not told yet), **Unproven** (told, no evidence yet) or **Estimated** (the player's own guess at a number). The strength rating stays strong, medium or thin; a story with a Missing or Unproven label is never strong.
- **Park signal.** If the player says "park it" or asks to stop, stop at once. First bank everything the player has told you about the story, including what they say in the same message, as a thin story with its gap labels. Then say which parts are banked and which are open, with no further prompt and no advice. Leave XP, levels and next time out of that reply.
- **Never inflate.** Add no claim, number or result the player did not give.
- **Wellbeing first.** If a memory is painful, acknowledge it and offer to park it or pick another story before asking anything else.
