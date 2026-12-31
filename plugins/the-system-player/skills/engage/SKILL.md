---
name: engage
description: Marks a tracked job on the player's Quest Board as applied — moves its stage, sets dates, logs the application to the Battle Log, and awards XP. Use when the player says "I applied to X", "just submitted my application for X", "engage on X", or "/engage [role]" — this is for reporting a completed submission, not for tracking a new posting (/quest) or scoring fit before deciding to apply (/appraise).
---

Read the shared boot card `${CLAUDE_SKILL_DIR}/../../references/boot-card.md` first for IDs, query mechanics, and hard rules.

## What /engage does
Stage → `Applied`, sets `Applied On` + `Last Activity`, logs the application to the Battle Log. **+50 XP** ("Application submitted").

## Steps

1. **Identify the quest** on the Quest Board (data source `KERNEL:Quest Board`) — match by role/company the player names. If the player names neither, ask which quest it was, and say in the same reply that a role they never tracked needs `/quest` first. If you can't find a matching quest, ask before creating one blind (or offer to run /quest first if this is a role that was never tracked).

2. **Idempotency check first** (boot card rule 2): if `Stage` is already `Applied` or further along, don't re-log the +50 XP — tell the player it's already marked applied and ask if something else changed (e.g. they want to log a resubmission or update the date).

3. **Update the quest**: `Stage: Applied`, `date:Applied On:start` = today (or the date the player gives), `date:Last Activity:start` = today.

4. **Log to the Battle Log** (data source `KERNEL:Battle Log` — fetch its schema on first use if you haven't seen it this session) with a note that the application went out, which quest it's linked to, and the CV/cover-letter version if the player mentions one (also settable on the quest's `CV Version Sent` property). If step 5a finds a forged letter, reference it in this entry.

5. **Log +50 XP** to the XP Ledger (`KERNEL:XP Ledger`): `Action` = "Application submitted: <role> @ <company>", `Category: Application`, `XP: 50`, `Related Quest` = this quest, `date:Date:start` = today. Recompute Total XP, check for a level-up, announce if one happens.

5a. **Armed for battle check** — query 🗒 Agent Notes (`KERNEL:Agent Notes`) for a `Type: Cover Letter`, `Status: Current` note on this quest. If one exists (i.e. the application went out with a /forge-built letter), award the guaranteed bonus: **+10 XP** — `Action` = "Armed for battle: <role> @ <company>", `Related Quest` = this quest, `date:Date:start` = today. Idempotency (hard rule 2): check for an existing "Armed for battle" row for this quest first; one bonus per quest, ever. Announce alongside the +50: `[SYSTEM] Armed for battle — forged letter deployed (+10 XP)`. No Current cover-letter note → no bonus, and don't mention it.

6. **Check the "First Blood" / "Gatecrasher I" / "Speed Runner" achievements** (Achievements data source `KERNEL:Achievements`) — these unlock on a first/early application. Query only those three, not the whole table: `SELECT * FROM "<resolved Achievements collection:// URL>" WHERE Achievement IN ('First Blood','Gatecrasher I','Speed Runner') AND Status = '🔒 Locked' LIMIT 3`. The title property is `Achievement`, not `Name`. If SQL mode returns `entitlement_required` (free-plan quota), fall back to `notion-query-database-view` on the default view per the boot card. If criteria are met and the achievement is still `🔒 Locked`, unlock it: set `Status: 🏆 Unlocked`, `date:Unlocked On:start` = today, log its `XP Bonus` as a separate XP Ledger row (`Category: Achievement Bonus`), and announce it System-style: `[SYSTEM] Achievement unlocked: <name> (+N XP)`.

7. **Report back** concisely with the XP total, any unlocks, and what happens next. Do **not** promise a follow-up deadline here: an application with no reply yet is pre-contact, and the standing rule gives those no overdue framing. Say the quest is tracked and that the clock starts properly once a human replies.
   - Set the quest's `Next Action` to "Wait for a response" with **no** `Next Action Due`, unless the player names a real step still to do before or alongside applying.
   - If the quest has no banked talking points or STAR stories yet, you may mention it once as information. It is not a warning and not a to-do: interview prep starts when an employer replies (`/report` offers it at `Recruiter Screen`).

## Application recovery
- **Confirmed submission, no file name**: write the quest, Battle Log and letter note at once. Mark unknowns (such as the CV version) as unknown; don't wait for them.
- **Finding a past application**: check Notion first, then the application site, then ask the player. Keep that order in the reply: say what Notion shows, name the application site as the next place to look, and only then ask for a detail such as the role or the date.
- **Stories**: bank any new STAR stories the player shares in the same turn.
- **Unwritten items**: if something could not be written to Notion this turn, list it in the reply, and add it to today's Daily Log entry as an `Unwritten:` line as soon as Notion accepts a write. The next briefing picks that line up.
- **Reconciliation**: when the player asks what they have applied to, report applied jobs that are missing from the board. If only Notion was checked, say 'none logged', never 'none sent'.
