---
name: report
description: Logs an inbound reply on a tracked job application — updates the Quest Board stage and activity clock, archives the message, and sets the next action. Use when the player says "they replied", "I heard back from X", "got an email about the Y role", "moved to next round", or "/report". Not for a message the player sent, which goes to /log.
---

Read the shared boot card `${CLAUDE_SKILL_DIR}/../../references/boot-card.md` first for IDs, query mechanics, and hard rules.

## Inbound only: a message the player sent goes to /log
If the message is one the player sent, say in one line that it is outbound, then run /log to archive it in the Battle Log. Don't hedge, and never change `Stage` for a sent message. If the message mixes both, log the sent part with /log and report the reply.

## What /report does
Logs the message to the Battle Log, updates `Last Activity`, moves `Stage` if the reply implies a stage change, and sets `Next Action`. A reply that moves the quest to `Rejected` earns +25 XP once per quest (step 5b). Any other reply has no fixed XP line in the Game Rules table — don't invent XP for it (boot card rule 5); that XP comes from later, more specific commands (/engage, or a stage-completion action).

## Steps

1. **Identify the quest** and get the actual message text/content from the player (or a forwarded email/screenshot) — don't summarize before archiving; the Battle Log wants the full text as the raw source.
   **If the player tells you the outcome but not the text** ("they turned me down"), do steps 2 to 6 now with the player's own words as the logged message. Then ask for the full text, and add it to that same entry when it comes. Never hold the stage change or the XP until the text arrives. Ask first only when you can't tell which quest it is or what the reply means.

2. **Log the full message to the Battle Log** (data source `KERNEL:Battle Log` — fetch its schema on first use if you haven't seen it this session), linked to the quest and, if it's from a specific person, to their Hunter Network entry (create a stub contact if this is someone new).

3. **Update the quest**: `date:Last Activity:start` = today. Map the reply to a `Stage`:
   - Recruiter screen scheduled/happened → `Recruiter Screen`
   - Hiring manager round → `Hiring Manager`
   - Panel/case study → `Panel / Case`
   - Final round → `Final Round`
   - Offer → `Offer`
   - Rejection → `Rejected` (still counts — rewards effort, never treat this as a loss condition; tell the player `/respawn` is there if they want to try again later)
   - Just an acknowledgment/no real update → leave `Stage` as-is
   If you're not sure which bucket a reply falls into, ask rather than guessing — a wrong stage skews the SLA clock and any XP a later command grants off of it.

4. **Set `Next Action`** on the quest — a concrete next step in the player's own words where possible ("prep for recruiter screen Tuesday", "send thank-you note", "await panel feedback"). If it has a real due date, set `date:Next Action Due:start` and stop there. `Next Action`/`Next Action Due` live on the Quest Board and nowhere else — the player sees them on a calendar through the Quest Board's own **📆 Next Actions** calendar view (created once by `/awaken`), not through a copied row. Never write a follow-up duplicate into 📅 System Calendar: a copy goes stale the moment the player edits the due date on the board.
   **When the reply moves the quest to `Recruiter Screen` (scheduled or held) for the first time,** this is when interview prep starts. Set the `Next Action` to prepare for that screen (with its date as the due date if one is known), and offer two follow-ups: `/raid` for the full play on this role, and a focused `/intake` session to build the STAR stories this role needs (banked into the Skill Inventory). Offer, don't run them unasked. Make this offer only on that first move to `Recruiter Screen`: never when the reply moves the quest to `Rejected`, `Closed – No Response` or `Withdrawn` (there, suggest `/respawn` at most, and no interview prep).

5. **If this is a completed interview stage** (Recruiter Screen/Hiring Manager/Panel/Final Round actually *completed*, not just scheduled), the boot card's Game Rules table pays out 75/100/150/200 XP respectively. Before logging, query the XP Ledger filtered to this quest for a row whose `Action` already names this exact stage (e.g. "Recruiter Screen completed: <role> @ <company>") — only log a new entry if none exists, so a `/report` re-run on the same reply, or a second reply about the same completed stage, can't double-pay it.

5b. **If the reply moves the quest to `Rejected`**, query the player's own XP Ledger filtered to this quest for an existing "Quest failed (rejection)" row before logging. Only if none exists, append one +25 row ("Quest failed (rejection) — effort banked: <role> @ <company>"); a repeat `/report` adds none. In the same turn, offer the +25 lesson bonus. Non-rejection replies earn no new XP here. Read and write only the player's own instance. The weekly `/levelup` flags any `Rejected` quest that still has no such row.

6. **Report back**: what changed (stage, next action), and flag if a decision or draft is now needed from the player (e.g. "want me to draft a reply?" — draft only, never send, per hard rule 1).

   **After a rejection, reply with this text instead**, with the player's own company, total and level. It replaces the `[SYSTEM]` status line, and no theme rewords it:
   > I'm sorry about <company>. A no is hard after the work you put in.
   > That work still counts: +25 XP. You're at <total> XP, Level <level>.
   > I've marked the quest as Rejected and saved your words in the Battle Log. If you have their full message, paste it here and I'll add it.
   > No rush: tell me one thing you took from this and I'll log it for another +25 XP. If you want to try this role again later, /respawn is there.

   - "Quest failed (rejection)" is only the name of the XP row. Never say "Quest failed" to the player.
   - Say "+25 XP" in the second line only when step 5b added the row in this turn. If the row was already there, say that this rejection is already logged, give the total and level, and claim no new XP.
   - If the player already gave the full message, say that you saved it, and don't ask for it again.
