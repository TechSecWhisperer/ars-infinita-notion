# Player's Guide

A longer walkthrough for once you're installed and connected. If you haven't done that yet, start with the [Quick start](../README.md#quick-start) section of the README. Every command is listed in the [command reference](COMMANDS.md), and setup snags are in [Troubleshooting](TROUBLESHOOTING.md) — this doc picks up right after `/awaken` finishes.

---

## Your first session

### 1. Awaken

If you haven't already, run `/awaken`. This is covered in the README, but the short version: it builds your workspace, writes your Kernel, and walks you to Level 4 as part of setup. Don't skip ahead of it — every other command assumes the Kernel exists.

### 2. Your first quest

Find a job posting you actually care about — a real one, not a test. Paste the link (or just describe the role) and say something like:

> "Track this: [link]"

or run:

```
/quest [link]
```

The System creates an entry on your **Quest Board**, and creates or links a **Gate Intel** record for the company so research has somewhere to live. This also starts an SLA clock on the quest — a nudge later if it goes quiet.

If you want to pick a quest back up later instead of adding a new one, name the role or company and `/quest` will pull up a fast briefing (stage, latest notes, what's next) instead of creating a duplicate.

### 3. Appraise it

Before you commit real effort to an application, get an honest read on it:

```
/appraise
```

This scores your fit against your **Status Window** and **Stat Sheet** (your profile — see Step 4 if you haven't built this out yet), names the actual gaps instead of hand-waving, and pulls talking points you can use later. It also kicks off a `/scout` on the company if one hasn't run yet.

This is deliberately not instant — real reasoning takes a moment. If the role isn't tracked yet, run `/quest` first; if you've already submitted the application, you want `/engage`, not this.

### 4. Build your profile (if you haven't yet)

Everything tailored — CVs, cover letters, fit scores — comes from your **Status Window**: your positioning, experience, metrics, and target roles. Build or update it with:

```
/intake
```

This runs as a real interview: one question at a time, capped at a handful of questions per session, banking each answer immediately so nothing lives only in the chat. You don't have to do it all at once — a focused follow-up ("I have a new metric to add") works the same way as a full rebuild.

When the session is about a story, `/intake` starts with one concrete moment and follows your thread: the scene, what you did, what changed, and the numbers last. Gaps are labelled **Missing**, **Unproven** or **Estimated**, so you always know what a story still needs. Say "park it" to stop at any point; everything you've told it so far stays banked.

### 5. Forge your materials

Once you've appraised a role and have a profile to draw from:

```
/forge
```

drafts a tailored cover letter from the job description, your profile, and the Gate Intel research — then runs it through a voice pass so it doesn't read like AI wrote it. It's filed against the quest with its own lifecycle tracking (so a later redraft supersedes the old one cleanly, it doesn't just pile up).

```
/armor
```

builds your tailored CV the same way — an editable master, a voice pass, and both a send-ready copy and an editable file attached to the quest.

Your CV is assembled from a library of named sections, so you can rearrange it in plain language — "move my skills above experience", "drop the interests bit", "put certifications at the top", "add a work rights line". There are layout presets too (graduate, career change, technical, academic, cleared/government), and switching between them reorders your sections without touching a word of what they say.

It also adapts to where the job is, not where you are. Resume convention genuinely differs by country — two pages is right in the UK and wrong in the US, a photo is normal in Germany and can get your application binned in Australia, and a Polish employer may discard a CV that has no data-consent line. `/armor` reads the target country off the quest, applies that market's conventions, and tells you in one line what it changed so you can overrule it.

### 6. Engage

When you actually submit the application (not before):

```
/engage
```

This moves the quest's stage, logs dates, records it to your Battle Log, and awards XP for the real-world action you just took.

---

## The daily loop

Once you're set up, most sessions look like this:

1. **`/grind`** — a read-only scan of your whole pipeline: what's due, what's gone stale, what's an open next action. Start here when you're not sure what to work on.
2. **Work whatever `/grind` surfaced** — appraise a new quest, forge a letter, log a reply with `/report`, follow up on a stalled one.
3. **`/touch`** — check who in your network is overdue for a reach-out, if you're doing any networking that day.
4. **`/status`** — a quick read-only check of your level, XP, and streak, any time you want it.

Weekly, run `/levelup` — a review ritual that checks your pipeline health, response-rate stats, catches contradictions or stale claims in your notes, and logs a couple of enhancement suggestions for the System itself.

If something about how the System behaves isn't working for you, `/patch` logs a standing correction so every future session (including scheduled ones) follows it automatically — including pausing a feature outright if it's doing more harm than good.

**📅 System Calendar:** your briefings, weekly reviews, and reminders land as dated rows in a 📅 System Calendar database in your workspace — open Notion Calendar (or the database itself) and you'll see them there. It's just the notification layer; your Daily Log is still what's actually true.

**Your due follow-ups are not copied there.** `Next Action` and `Next Action Due` live on your Quest Board and only on your Quest Board. You see them on a calendar through the board's own **📆 Next Actions** view (`/awaken` adds it), which means you're looking at the live row — change a due date and the calendar changes with it, because there's nothing to keep in sync.

---

## XP, levels, and streaks

The public rules you can rely on:

- **Real actions earn XP.** Setup steps, application submissions, cover letters, intake work, and other tracked actions each carry their own XP value, logged to your XP Ledger.
- **XP accumulates into levels.** Your level is a running reflection of real work done, not a countdown or a quota.
- **Streaks track consistent engagement** over time and show up on your `/status` read-out alongside your level and XP.
- **History is permanent.** New mechanics that ship later never rewrite what you've already earned, and your existing XP is never re-scored retroactively — what you have, you keep, no matter how the System evolves around it.
- **Duplicate-proofing is built in.** Idempotent commands like `/awaken` and lifecycle-tracked actions like `/forge` and `/intake` guard against double-counting the same action twice.

**The exact XP values and level thresholds are published** — they are in the plugin's own shared boot reference (`plugins/the-system-player/references/boot-card.md`), which ships with every install and which you are welcome to read. Nothing about the scoring you earn is hidden from you.

Some content in The System does stay sealed and is discovered by playing rather than by reading a spec — that is a deliberate part of the design, and it is a smaller set than "the numbers". If you're curious about something you've noticed but that isn't documented anywhere in the plugin's own command descriptions, that's expected — ask the admin with `/petition` if you want to understand it better.

---

## Getting unstuck

- `/doctor` — full diagnostic pass, self-repairs local problems, escalates anything it can't fix itself.
- `/vitals` — see exactly what your current session can do (Notion connectivity, browser layer, mobile vs. desktop capability).
- `/petition` — anything else: bug, question, idea, or appeal.

See [Troubleshooting](TROUBLESHOOTING.md) for the most common setup snags.

---

## Your world

Your workspace is a set of linked Notion databases the System reads and writes for you:

- **Quest Board** — every role you're chasing, its stage, and the next move.
- **Status Window & Stat Sheet** — your positioning, and a living map of your competencies with evidence strength.
- **Story Bank** — your best STAR stories, built once and reused for every application and interview.
- **Hunter Network** — your contacts, with follow-up timing handled for you.
- **Gate Intel** — reusable company research.
- **Battle Log · XP Ledger · Achievements · Daily Log** — the record of everything you've done and earned.
- **📅 System Calendar** — your briefings, weekly reviews and reminders, as dated rows you can see in your own Notion calendar view. It is a delivery channel, not a source of truth: the Daily Log stays authoritative. Your due follow-ups are *not* copied here — they live on the Quest Board and surface through that board's own **📆 Next Actions** view, so you are always looking at the real row.

---

## The browser layer

For company research and job postings that need real rendering, the System drives a headless browser (`agent-browser`) on your machine. `/awaken` offers to set it up, and **`/browse` is the command that drives it** — everything else hands it the page. That is deliberate: one probe, one place that can be wrong.

Without a browser — mobile-only, or a session that cannot run one — the System says so and offers to work from text you paste, rather than reporting research it never did. Tracking, appraising, forging and the whole XP loop keep working fully.

Run `/vitals` any time to see what your current session can do.

---

## Updating

New mechanics arrive two ways:

- A **Patch Feed** entry appears in your Notion workspace describing what changed and why. The same feed is published as a plain file at [`feed.json`](../feed.json), which any agent can read over HTTPS without a browser.
- You pull the update: use the plugin manager for Claude Code or Claude desktop, follow
  the tag-specific remove-and-re-add steps in the README's
  [Codex plugin instructions](../README.md#codex) for a newer repository-plugin release,
  or re-run the matching `npx` installer for standalone Antigravity/Codex skills.

  `codex plugin marketplace upgrade ars-infinita-notion` refreshes the configured Git
  snapshot at its existing ref; it does not select a new tag.

The promise that makes this safe to keep running: **new mechanics never rewrite your history, and your XP is never re-scored.** What you have already earned, you keep. Updates add to the game going forward.

### Which version number is which

| Number | Where you see it | What it versions |
|---|---|---|
| **Plugin / mechanics version** | `/status`, `/doctor`, the Patch Feed, [`CHANGELOG.md`](../CHANGELOG.md), your Kernel | The game itself — rules, XP, commands. The one that matters to you, and the one `/plugin update` moves. |
| **Seed version** (e.g. `1.0.0`) | Your Kernel's Versions section | The *shape* of your Notion template — which pages and databases exist. Changes rarely; a mismatch with the mechanics version is normal. |
| **`@ars-infinita-notion/system-skills`** | npm | Standalone skills for Codex or Antigravity. Codex can also install the repository plugin; the package version is checked against the plugin version at build time. |

Since `1.3.8` the plugin version and the mechanics version are **one number**, so every release moves the Patch Feed head your agent checks against.

**What each digit means.** The **major** is a release line — Alpha was `1.x`, **Beta is `2.x`** — and also moves when an existing install must be re-run to keep working. The **minor** is a change to the game's rules: XP values, level thresholds, badge criteria, unlocks, new commands. The **patch** is everything else that reaches you — fixes, copy, delivery. A major here is a phase marker first, not a warning that something broke.

If `/doctor` says your Mechanics Version is behind the Patch Feed head, that is the one worth acting on.
