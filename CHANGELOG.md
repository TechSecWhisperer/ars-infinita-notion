# Changelog

All notable player-facing changes to Ars Infinita Notion (A.I.N) are logged here. Dates are UTC.

Version numbers here are the **plugin version** — set in `plugins/the-system-player/.claude-plugin/plugin.json`, the only hand-set version in this repo. **It and the Patch Feed's `mechanics_version` track each other exactly** (ruled 2026-08-13). They used to be allowed to diverge on a delivery-only release, and that permission caused the problem it was meant to describe: four consecutive releases could not move the feed head, so nothing in them reached anyone. One number now — every release moves the head your agent checks against, and a build check fails if the two ever differ. Two other numbers version different things and are not expected to match: the **Seed / template-schema revision** (the shape of your Notion template), and nothing else. The `@ars-infinita-notion/system-skills` **npm package** tracks this number exactly — since v1.3.2 it ships the skills prebuilt, so its version is what a Codex or Antigravity user actually receives.

**What each digit means** (from v2.0.0): the **major** is a release line — Alpha was 1.x, Beta is 2.x — and also moves when an existing install must be re-run to keep working. The **minor** is a change to the game's rules: XP values, level thresholds, badge criteria, unlocks, new commands. The **patch** is everything else that reaches you — fixes, copy, delivery. A major here is a phase marker first, not a promise that something broke.

## v2.0.34 — 2027-01-02

**Clearer drafts, and the game picks the right command.** Say what you want in plain words, and the game starts the command that fits or tells you that none fits. It can write a short note to one person, and it saves your reasons and corrections for later drafts in your own workspace. XP values and rules are unchanged.

### What changed

- You can say what you want in plain words. The game starts the command that fits and tells you which one it uses.
- If no command fits, the game tells you and notes it in your System Log.
- /recruit can write a note to one person: an introduction, a request for a referral, or a request for advice. It never sends the note, and a draft earns no XP.
- Letters, CVs, messages and form answers follow one writing standard: a target length, your own voice, and only facts from your records.
- If the game does not know why you want a job, it asks you once and keeps your answer.
- When you correct a draft, the game keeps the correction for your next drafts.
- If you ask for a CV before your profile is filled in, the game offers to start /intake and waits for your yes.
- If the game cannot open web pages, it asks you to paste the page text.
- The install guide is in plainer English.

## v2.0.33 — 2026-12-31

**3 changes to the player plugin.** This release: /intake opens a story with one prompt and names /armor for a CV; /engage names the application site before it asks about a past application; Correct the plugin and package guides to plain English. No XP, progression, or player data changes.

## v2.0.32 — 2026-12-24

**Clearer help with rejections, your CV and LinkedIn.** A rejection gets a kind answer with your new XP total, and the game asks first when a request is not clear. It can review your LinkedIn profile, and your CV uses the job titles and dates you recorded. No XP, progression, or player data changes.

### What changed

- When a company says no, the game answers with care. It shows the XP you earned and your new total.
- If a request is not clear, the game asks which review you want before it reads or changes anything.
- If you say you applied but do not name the job, the game asks which job it was.
- The game can review your LinkedIn profile. It shows what does not match your records and writes new text.
- The game changes a part of your LinkedIn profile only after you say yes to that part.
- Your CV lists each earlier job on its own, with the title exactly as you recorded it.
- Dates on your CV stay on the title line of each job, so that hiring software reads your jobs correctly.

## v2.0.31 — 2026-12-22

**Your applications and rejections now count properly.** The game records both immediately, and a rejection gives the +25 XP that the rules already include. The weekly review shows what was missed, the game checks your own rules before it opens an application form, and story coaching asks one question at a time. XP values and rules are unchanged.

- When you say you applied, the game records it immediately. If a detail is missing, it is marked as unknown.
- When you report a rejection, the game records it immediately and gives you +25 XP, once for each job.
- The weekly review shows you applications missing from your Quest Board, and rejection XP that was not recorded.
- Before the game opens an application form, it checks the rules you set. If you do not want to use that site, it tells you and looks for another way to apply.
- Story coaching asks one question at a time. Say "Park it" to stop. The game keeps what you told it.
- Each job shows the job board it came from.
- If the game cannot save an application to Notion, it tells you and saves it later.

## v2.0.30 — 2026-12-21

**2 changes to the player plugin.** This release: The /quest skill writes exactly Source: <name>; Update references/boot-card.md, skills/mercy/SKILL.md, tests/system_log_rows.test.mjs. No XP, progression, or player data changes.

## v2.0.29 — 2026-12-19

**8 changes to the player plugin.** This release: Update references/boot-card.md, tests/linkedin-review.test.mjs; Update skills/appraise/SKILL.md, tests/appraise-leadership-evidence.test.mjs; Update skills/awaken/SKILL.md, tests/levelup-linkedin-visibility.test.mjs; Update skills/armor/references/EXPORT-TEMPLATE.md, tests/armor-earlier-roles.test.mjs; Update tests/armor-parser-safety.test.mjs; and 3 more. No XP, progression, or player data changes.

## v2.0.28 — 2026-12-17

**/report loads again.** The /report skill's header was malformed in v2.0.27, so some apps could fail to load it. No XP, progression, or player data changes.

## v2.0.27 — 2026-12-17

**Clearer /appraise and /report.** `/appraise` reads your Status Window and Stat Sheet before it scores, and if a posting won't open it asks you to paste the job description instead of guessing. `/report` is for replies you receive: a message you sent goes to `/log` and never changes a quest's stage. No XP, progression, or player data changes.

## v2.0.26 — 2026-12-11

**Interview prep now waits until an employer replies.** While a quest is Saved or Applied, your next action is "Wait for a response" with no due date. When `/report` first moves a quest to Recruiter Screen, it sets a prep next action and offers `/raid` and an `/intake` session, never after a rejection, a closed quest or a withdrawal. If an earlier version set a STAR-story next action on an applied quest, change it to "Wait for a response". No XP, progression, or player data changes.

Also in this release: the project's public website and its contributor guide. No change to the game.

## v2.0.25 — 2026-11-21

**The System can draft your routine messages.** Pick a tone (warm, direct, playful or formal) and The System writes a draft. Drafts are saved in your own System folder (`~/.the-system/routine-drafts`, or the folder named by `SYSTEM_DRAFTS_DIR`). Read and edit them before you use them. Nothing is ever sent for you. No XP, progression, or player data changes.

**Note on numbering:** plugin, package, and Patch Feed move to 2.0.25 in lockstep.

## v2.0.24 — 2026-10-27

**Release availability and Codex marketplace updates are clearer.** The guide links to the live GitHub Releases and npm destinations instead of a dated version snapshot. Codex instructions explain how to select a newer immutable marketplace tag, and the player release history no longer lists the unpublished v2.0.22 draft as shipped. No XP, progression, or player data changes.

**Note on numbering:** plugin, package, and Patch Feed move to 2.0.24 in lockstep. Installation guidance and public release-history correction only.

## v2.0.23 — 2026-10-26

**Codex users can install the Player Edition from this repository's plugin marketplace.** The standalone npm skill installer remains available for users who prefer individual skills. Setup notes clarify Notion sign-in, starting a fresh session after install, and how AI provider processing relates to your Notion workspace. No XP, progression, or player data changes.

**Version availability:** repository source, published GitHub Releases, the npm registry, and the repository marketplace are separate destinations. Check the published Releases and registry to confirm availability. The marketplace is a repository-scoped installation source, not a listing in the universal public Plugins Directory.

**Note on numbering:** plugin, package, and Patch Feed move to 2.0.23 in lockstep. Copy, installation, and data-handling documentation only.

## v2.0.21 — 2026-10-15

**Dual-channel petition intake with player preference check and simplified quick start.** Enhances player-to-admin communication with preference-based channel routing and simplifies onboarding:

- **Dual-Channel Petition Routing.** Upgrades `/petition` to inspect session capabilities (`gh auth status` and `/browse` agent-browser support) and prompt the player for their preferred submission route: GitHub Issues (public, requires GitHub account) or Notion Petition Intake (private admin intake, filled automatically by the agent via browser automation on paid subscriptions).
- **Player Quick Start Simplification.** Streamlines step 1 setup across Claude Code, Claude Desktop, and CLIs by replacing repetitive directory creation explanations with direct, punchy setup instructions while fully preserving the project lore, story, and commands.
- **Contract and Test Alignment.** Updates `packages/system-skills/test/checks.mjs` to authorize dual-channel routing and verifies all 10 check gates, mobile degradation fixtures, and visualization adapter tests.

**Note on numbering:** mechanics version moves to 2.0.21 in lockstep. Usability, documentation, and channel routing update. No XP value, level threshold, badge criterion or unlock rule moved. Patch.

## v2.0.20 — 2026-10-15

**5-Dimensional skill use-case evaluation inventory and authority-groundedness protocol.** Formalizes rigorous evaluation standards across all System skills and enforces the zero-running-from-memory invariant:

- **5-Dimensional Skill Use-Case Inventory.** Introduces `plugins/the-system-player/references/use-case-inventory.md` establishing evaluation across 5 dimensions: (1) Direct Requests, (2) Indirect Requests, (3) Incomplete Inputs, (4) Negative Boundary Demarcation, and (5) Edge Cases & Invariants.
- **Foundational Authority Invariant.** Enforces "Zero Running From Memory" across all agent sessions. System state (XP, levels, streak, quest stages) must always be read from live Kernel and database queries rather than stale conversation history or parametric recall.
- **Independent Claude Sonnet & Codex Audit Fixes.** Fixed relative reference paths (`../../references/`) in `boot-card.md`, renumbered boot ritual sequence cleanly, removed hand-set version headers, updated `transform.mjs` path stripping rules, and validated all 28 built skills against Codex's native `quick_validate.py`.
- **Automated Test Battery Expansion.** Added `packages/system-skills/test/use-case-inventory.mjs` integrated into `npm test` and `npm run check`.

**Note on numbering:** mechanics version moves to 2.0.20 in lockstep. Quality assurance and authority evaluation framework. No XP value, level threshold, badge criterion or unlock rule moved. Patch.

## v2.0.19 — 2026-10-15

**Player-side vendor capabilities reference and multi-client install sync.** Delivers grounded vendor beta feature intelligence directly to the player surface:

- **Vendor Capabilities & Multi-Surface Guide.** Establishes `plugins/the-system-player/references/vendor-capabilities.md` detailing official vendor features (Anthropic Claude inline visualizations beta, Claude Dashboards MCP beta, OpenAI Intelligent UI, Canvas) and their application to `/status`, `/appraise`, `/grind`, and `/armor`.
- **Reference Stamping Across Distribution Targets.** Updates `packages/system-skills/builder.mjs` to stamp `vendor-capabilities.md` into all Codex skill reference folders and the Antigravity plugin references.
- **Local Multi-Client Deployment.** Automated verification and installation into `~/.gemini/config/plugins/the-system-player` and `~/.codex/skills`.

**Note on numbering:** mechanics version moves to 2.0.19 in lockstep. Reference documentation and multi-client distribution sync. No XP value, level threshold, badge criterion or unlock rule moved. Patch.

## v2.0.18 — 2026-10-15

**Desktop App Native visual presentation and CLI zero-slop adaptation.** Enforces strict surface boundaries between Desktop App GUI environments and Terminal CLIs:

- **Desktop App Native Visualizations.** In desktop or web GUI sessions (Claude Desktop, Claude Web, Antigravity IDE), skills render native interactive visual widgets (XP radars, fit-gap spider charts, pipeline stage funnels) to enhance visual comprehension.
- **Terminal CLI Zero-Slop Contract.** In pure terminal CLIs (Claude Code CLI, agy CLI, Codex CLI, SSH/tmux), skills strictly render clean Unicode ASCII art (box-drawing frames, block progress bars, aligned tables), preventing raw unrendered HTML/SVG markup dumps in terminal streams.
- **Multi-Surface Presentation Adapter.** Introduces `@ars-infinita-notion/system-skills/lib/visualization-adapter.mjs` with positive surface detection and clean fallbacks.
- **Vendor Capabilities & Multi-Surface Guide.** Documents grounded vendor beta feature intelligence (Claude inline visualizations, Claude Dashboards via MCP, OpenAI Intelligent UI, Canvas) in `plugins/the-system-player/references/vendor-capabilities.md`, fanning out to local client installations.

**Note on numbering:** mechanics version moves to 2.0.18 in lockstep. Multi-surface visual presentation and CLI zero-slop improvements. No XP value, level threshold, badge criterion or unlock rule moved. Patch.

## v2.0.17 — 2026-10-14

**Authoritative 28-command catalog sync and cross-runtime descriptions.** Solves command discovery omissions across decoupled agent runtimes:

- **Authoritative 28-Command Roster.** The shared boot card (`boot-card.md`) embeds the complete catalog of all 28 commands with 1-line plain-language descriptions, execution requirements, and degradation fallbacks. Agents across Claude Code, Codex, and Antigravity immediately understand `/status`, `/levelup`, `/gather`, `/log`, and all specialized skills without needing to inspect every separate skill file.
- **Cross-Surface Synchronization.** Dist builds and manifest hashes updated across Codex and Antigravity distributions in lockstep.

**Note on numbering:** mechanics version moves to 2.0.17 in lockstep. Delivery and documentation integrity improvements. No XP value, level threshold, badge criterion or unlock rule moved. Patch.

## v2.0.16 — 2026-10-14

**Simpler setup and clearer daily guidance.** Eliminates manual seed-link queries and ID prompts during `/awaken` onboarding:

- **Zero-friction discovery engine.** `/awaken` automatically locates and verifies your Notion workspace root page. It discovers all 13 canonical databases and 7 system pages by name with schema validation. Players are never asked to query IDs or paste seed links.
- **Daily briefing guidance.** Clear, grounded guidance is available across commands. When routine scheduling is supported, setup can offer a daily briefing without blocking play.
- **Atomic Multi-Client Installer.** `install-unified.mjs` provides transactional atomic staging with automatic rollback backup for Codex CLI, Antigravity CLI, and Claude Code environments.

**Note on numbering:** mechanics version moves to 2.0.16 in lockstep. Setup delivery and discovery improvements. No XP value, level threshold, badge criterion or unlock rule moved. Patch.

## v2.0.15 — 2026-09-28

**Public metadata cleanup.** Personal author metadata is replaced with neutral project contributor metadata across the marketplace, package, plugin, license, and README. No game rules, XP values, thresholds, badges, unlocks, or player data change. Mechanics version moves to 2.0.15 in lockstep — Patch.

## v2.0.14 — 2026-09-28

**/armor grows a consistent look and a guaranteed voice pass.** Two community-requested improvements ship together, and they answer the same underlying complaint from opposite ends: a CV that changes its appearance every export, and a CV that reads like it was written by an assistant.

- **The canonical export template.** Every /armor export — the styled HTML copy and the editable .docx — now renders from one default template: a single type family at readable sizes, a fixed rhythm of spacing between sections and entries, conventional section headings, right-aligned consistent dates, and monochrome colour with a single optional accent. Two exports built months apart now look like they came from the same person. It is the default, not a cage: choosing a layout preset reorders the sections as before, and any direct request ("sans-serif", "bigger name", "no rules under headings") overrides the template line by line — your override is recorded on the master note so the next export reproduces it.
- **The automatic /ghost pass.** Before any export or attachment is produced, the finished draft now runs through /ghost — the same de-AI voice pass /forge has always applied to cover letters. AI tells (em-dash chains, "I am excited to", tricolon padding, mirrored-JD phrasing) are stripped and the wording rebuilt in your voice. It is a voice pass, not a fact rewrite: every claim, number and achievement stays exactly as you wrote it. A reorder of existing sections never triggers a second pass; the pass runs when export-bound text is (re)drafted.

**Note on numbering:** mechanics version moves to 2.0.14 in lockstep. Copy and delivery behaviour only — no XP value, level threshold, badge criterion or unlock rule moved — Patch.

## v2.0.13 — 2026-09-21

**The View Window: see your game in your own workspace.** Until now your game was legible only by asking — /status narrated your Player Card while the databases behind it sat unopened, because a raw Notion database is a spreadsheet, not a game. /awaken's setup already created one native view (the 📆 Next Actions calendar on the Quest Board); it now builds the game's whole window:

- **🎯 Active Quests** — a table view on the Quest Board: active quests only, sorted by next action due. The answer to "what am I playing right now" without asking.
- **📈 XP: last 30 days** — a table view on the XP Ledger: the last month of raw XP, newest first. Your streak and level are derived numbers the agent reports; the ledger is the raw truth, and seeing it is what makes progress feel real rather than asserted.
- **🎖️ Earned** — a gallery view on Achievements showing **only what you have actually unlocked**. This is deliberately narrower than the database: a view persists, refreshes itself, and is visible to anyone the page is shared with, so it can never enforce the never-reveal rule turn by turn the way your agent can. Locked tiers, future badges and sealed mechanics stay invisible here — permanently, by design. The next-tier hint stays where it belongs: in your agent's reply, under the existing rule.

Each view is created idempotently (checked by name, never duplicated) with a plain-language fallback telling you how to add it yourself if your surface can't create views — the same pattern as the calendar view. Migration runs now create any of the four that are missing, and the migration inventory verifies all four by name — the gap that left one migrated instance without its calendar (issue #27) would otherwise repeat for the three new views.

**Note on numbering:** mechanics version moves to 2.0.13 in lockstep. Copy/delivery change only — no XP value, level threshold, badge criterion or unlock rule moved — Patch.

## v2.0.12 — 2026-09-19

**The setup docs catch up with /awaken.** The README's setup steps still described the old way: make a project folder yourself, then run /awaken. They now match what /awaken has done since 2.0.11 — it builds the folder itself and, when your session has none, asks you one question: where should your project live? The desktop-app step no longer warns about a silent cold start that doesn't happen, while keeping the still-true advice that connecting a folder first means no question later. Also fixed five stale counts in the docs: 27 commands (the prose said 26 on the same page as the badge that says 27) and 28 skills in the installer docs — the plugin ships one skill that is not a listed command, so the two numbers are different and the docs now say so consistently.

**Note on numbering:** mechanics version moves to 2.0.12 in lockstep. Documentation and copy only — no XP value, level threshold, badge criterion or unlock rule moved — Patch.

## v2.0.11 — 2026-09-19

**/awaken creates your project folder itself — and asks where it goes.** At the end of setup, /awaken writes two small context files (AGENTS.md and CLAUDE.md) into a project folder on your computer. If your session had no folder attached, the older wording asked you to attach or create one and re-run — outsourcing a machine step to the player, and the largest piece of avoidable setup friction in /awaken.

Now /awaken resolves the folder itself, in order: it uses the folder your session already has attached; if there is none but the session can write files, it asks one question — *where should your System project live?* — with no suggestion, no pre-filled path, and no blank-answer fallback. You give the full path; it creates exactly that. Declining is still respected: no folder is ever created that you did not name. Only a session with no file access at all skips, with the desktop-session note; if a later write is refused for a missing folder, the remedy is the same question, not a default. Setup no longer hands you a folder to create.

Nothing else changes: no XP value, level threshold, badge criterion or unlock rule moved, and re-running /awaken stays idempotent — an existing folder is reused, never rebuilt or duplicated.

**Note on numbering:** mechanics version moves to 2.0.11 in lockstep. Copy/delivery change only — Patch.

## v2.0.10 — 2026-09-16

**The game checks itself every boot.** New at startup: your agent fetches the public rule feed and verifies your instance's version and rule values against the published authority. On a mismatch it runs `/doctor`, and if real drift is confirmed it files a report automatically — XP-earning play pauses until your copy is repaired. An out-of-date instance can no longer silently play by different rules.

## v2.0.9 — 2026-09-16

**The call-home check.** Every boot, after reading the Kernel, your agent now fetches the public feed mirror over plain HTTPS and verifies the local `mechanics_version` and every rule value it is about to use against the published authority. On any disagreement it fails closed: `/doctor` decides drift vs stale cache first (the raw `/main/` mirror is known to serve stale cache), confirmed drift files a mechanical `/petition` (category Bug, no sealed values), and XP-earning play holds until it resolves. Reading, drafting and research continue throughout.

The check exists because rules used to be trusted to match wherever they were read from. Skills now READ the rules at boot from one authored file — nothing is inlined into skill files at build time, so there is no second copy to drift. A confirmed drift produces a small automated Bug petition; that early-warning signal is the design, not noise to suppress.

**Note on numbering:** mechanics version moves to 2.0.9 in lockstep. The check changes how rule values are verified at boot but changes no XP value, level threshold, badge criterion or unlock rule — Patch.

## v2.0.8 — 2026-09-16

**`/mercy` exists.** The boot card has promised it since rule 10 was written — "Wellbeing > engagement > XP... /mercy and /patch are honoured instantly" — but no skill answered the command. The rules pointed somewhere players could not go. It now exists: `/mercy` cancels **one active bonus-quest obligation**, penalty-free, the moment you ask. No "are you sure", no cost warning, no streak guilt, no counter-offer. Asking a second time would turn a relief valve into a negotiation, so the valve only opens one way.

It targets the optional layer only — mandatory Career quests track real applications and are not mercy-able. If a mercy has already been used this calendar month, yours is still honoured; it is just noted in the log. The monthly note exists to surface patterns, never to gate the valve. And if the game is wearing you out more broadly, quiet mode is still there.

Also in this release: a one-word grammar fix in the `/forge` cover-letter steps.

**Note on numbering:** mechanics version moves to 2.0.8 in lockstep. A new command is a minor-semantics addition, but it changes no XP value, level threshold, badge criterion or unlock rule, and it ships alongside delivery-only copy — Patch.

## v2.0.7 — 2026-09-15

**Registering your handle gets its own form.** Handle registration rode the plain petition form's Other category, which asked for a description field a registration does not need and said nothing about alias safety at the point of choosing. There is now a dedicated **"Register your Hunter handle"** issue form that asks for exactly what registration needs — your handle, your current level, and the two version fields — and tells you before you type anything that a handle is a self-chosen alias that must not identify you, that handles are admin-registered with no duplicates, and that a conflict means the Game Admin comes back to you. The petition form's preamble now points handle claims at that form and scopes Other to what it is for, and `/awaken` step 7 files through the new template. The `HANDLE REGISTRATION:` title prefix is unchanged, so older filed registrations match the same admin tooling. No rule changed — this is a form and copy fix, which is why it ships as a Patch.

## v2.0.6 — 2026-09-09

**🔧 The System is in maintenance. Keep playing — expect rough edges.**

This is a heads-up, not a stop. Every command still runs, your Notion workspace is untouched, and nothing you have earned is re-scored or rewritten. What it means is that we are working on The System while you are using it, and you may hit a command that behaves oddly, a run that reports something strange, or an export that isn't right.

**Please tell us when something looks wrong.** That is the whole reason for announcing this rather than working quietly — use `/petition`, or open an Issue directly. Issues are public, so leave confidential job-search details out. A report naming the command you ran and what you expected is worth far more than a silent workaround; the previous release came from a player who did exactly that.

**Not affected:** your data, your progress, and your commands. Nothing is disabled — if something stops working, that is a bug we want to hear about, not expected behaviour.

**How long:** until we publish a note saying it has lifted. No date is promised, because we do not have an honest one.

**Note on numbering:** mechanics version moves to 2.0.6 in lockstep. No XP value, level threshold, badge criterion or unlock rule changed.

## v2.0.5 — 2026-09-09

**`/armor` tells you when it can't build a .docx, instead of handing you a broken one.** Reported by a player.

The export step told the agent, flatly, to build your `.docx` **via the docx skill** and to read that skill's instructions first. The System ships no skill by that name, and many sessions do not have one. The instruction left no room for that, so agents reached for whatever document library was to hand.

One player's result was a `.docx` **Microsoft Word refused to open** — *"you don't have permission to open this file"*, its wording for a corrupt document. They inspected the file, identified three faults in the generated OOXML, and repaired it themselves.

`/armor` now checks before it claims. With a builder present it uses it; without one it says so — *"no .docx builder is available in this session; here is the HTML, which opens in Word and can be saved as .docx from there"* — and delivers the HTML. It will not substitute an untested library to fill the gap.

Your CV master in Notion and the HTML export were correct throughout; only the `.docx` hand-off was at fault.

**Note on numbering:** mechanics version moves to 2.0.5 in lockstep. No XP value, level threshold, badge criterion or unlock rule changed.

## v2.0.4 — 2026-09-09

**Housekeeping. Nothing changes in play.**

The npm package ships a README documenting the structural checks that run before any release. That table had gone stale twice — it described four checks while six ran, was corrected to six, and nine were running. Three were undocumented: `kernel-reference-check`, `rewrite-collision-check` and `context-file-check`.

All are listed now, and `checks-doc-check` holds the table to the suite in both directions: a check with no row fails, a row naming no check fails, and the prose count is asserted separately because it is a second statement of the same fact.

This file's own header comment repeated the same list a third time and had drifted identically. That copy is deleted rather than corrected — a second list is a second thing to be wrong, in the file whose job is refusing second copies.

**Note on numbering:** mechanics version moves to 2.0.4 in lockstep. No XP value, level threshold, badge criterion or unlock rule changed.

## v2.0.3 — 2026-09-09

**Your setup notes now work in whichever agent you open next.** At the end of setup, `/awaken` writes a small file into your project folder so a fresh session picks The System back up without you explaining it again.

It used to write one file, named for the agent you installed from — `CLAUDE.md` on a Claude install, `AGENTS.md` on Codex or Antigravity. Open that same folder in a different agent and it started cold: the two conventions do not agree on a filename, and neither reads the other's.

It now writes **both**, on every agent. `AGENTS.md` carries the content; `CLAUDE.md` imports it in one line, because Claude Code reads only `CLAUDE.md` and does not read a bare `AGENTS.md`. The instructions exist once and the second file points at the first, so they cannot drift apart.

**Nothing to do on your side.** Run `/awaken` again if you want the second file now — it is safe to re-run — or it arrives on your next repair or migration run.

**If you keep your own notes in those files:** the block is fenced between two invisible markers, and a re-run replaces only what is between them. A file you already own is appended to, never overwritten, and `/awaken` says which it did. Notes written *between* the markers are inside the block and are replaced; keep your own writing outside them.

**Also:** `/awaken` now names the files it wrote, and reports a half-write — one file landed, one refused — as a failure of the step rather than a success.

**Note on numbering:** mechanics version moves to 2.0.3 in lockstep. No XP value, level threshold, badge criterion or unlock rule changed.

## v2.0.2 — 2026-09-09

**One command opens web pages now, instead of four pretending to.**

`/scout`, `/quest`, `/recruit` and `/gather` all need to read a live page sometimes. Each carried its own idea of how, and none of them checked first whether a browser was available — so on a session without one they could describe research that never happened. `/quest` was the worst of it: it carried a three-step fallback ladder of its own, so it could succeed or fail by a route nothing had tested.

`/browse` was already the command that checks properly and says so when it can't reach a page. Those four now hand it the page, and their competing instructions are **deleted** rather than left sitting underneath — the point was to remove paths, not add one. `/browse` also now separates "no browser here" from "browser fine, page unreachable" (dead link, login wall, bot check), because those need different things from you.

**The rule underneath it:** probe before claiming a capability, in either direction. Don't say something is unavailable because of where you appear to be running, and don't say it worked because it usually does. Attempt it, read the result, report what came back. Stated once, in the shared boot card every command loads.

A build check now refuses to ship any command other than `/browse` that drives the browser itself, so this can't quietly grow back.

**Note on numbering:** mechanics version moves to 2.0.2 in lockstep. No XP value, level threshold, badge criterion or unlock rule changed.

## v2.0.1 — 2026-09-09

**A command can no longer point at something that isn't in your workspace.** Commands refer to your databases by name. If one names something your workspace doesn't have, your agent's rule is to stop and log a question rather than guess — safe, but it means the command quietly does nothing instead of failing loudly.

`/gather` was doing that: it referred to your networking events database by a name the setup reference never declared. That name is now declared, and `/gather` resolves it.

**The more useful half is the check behind it.** A new build check refuses to ship any command naming something your workspace has no way to provide. It was written after a change prepared earlier the same day carried exactly that kind of dead reference into every command. That change never reached anyone — it was caught and withdrawn — but it was caught by a person looking, not by a check. Every existing check passed it, because they verify that surfaces agree with each other, not that a claim is true.

**Note on numbering:** mechanics version moves to 2.0.1 in lockstep. No XP value, level threshold, badge criterion or unlock rule changed.

## v2.0.0 — 2026-09-09

**Beta.** Nothing about how you play changes, nothing you have earned is re-scored, and there is nothing to do on your side.

**Setup now tells you when it couldn't finish.** At the end of `/awaken` it writes a small file to your computer so your next session picks The System back up without you explaining it again. On the desktop app that write can fail for one reason that was invisible: the app has **no access to your files at all** until you connect a folder to the session. Setup finished looking successful, wrote nothing, and every session afterwards started cold with nothing saying why.

`/awaken` now attempts the write and checks it landed. If it worked, it tells you where the file is. If it couldn't, it says so and tells you what to do — connect a folder, then run `/awaken` again, which is safe to re-run and won't rebuild anything already in your Notion. Everything built in Notion is finished either way.

**Also fixed:** if `/awaken` couldn't find your duplicated template it told you to ask the Game Admin for the Seed link — a link the setup instructions had already given you. It now points you back to those instructions.

**On the version jumping to 2.0.0:** the first number is a release line, not a warning. Alpha was 1.x, Beta is 2.x. Nothing you have installed stops working because it moved. See the numbering note at the top of this file.

**Note on numbering:** the mechanics version moves to 2.0.0 in lockstep, as it does on every release. No XP value, level threshold, badge criterion or unlock rule changed.

## v1.3.10 — 2026-08-27

**Build your CV the way you want it read.** `/armor` now assembles your CV from a library of named sections, so you can rearrange it by asking in plain language — "move my skills above experience", "drop the interests section", "put certifications at the top". Layout presets cover different situations (graduate, career change, technical, academic, and cleared or government roles), and switching between them reorders your sections without changing a word of what they say.

**It also adapts to where the job is, not where you are.** Resume convention genuinely differs by country, and getting it wrong costs you in both directions: two pages is right in the UK and over-long in the US, a photo is conventional in Germany and can get an application discarded in Australia or the US, and some European employers expect a data-processing consent line. `/armor` reads the target country from the quest and applies that market's conventions for length, spelling, dates, personal details, referees and work rights — then tells you in one line what it changed so you can overrule it. Adapting to a market changes how your history is presented, never the facts in it.

**Under the hood:** the guidance is authored once in `resume-library.json` and rendered to the reference the skill reads, with the sync enforced by `test/checks.mjs` so the two cannot drift apart. Each rule carries a provenance tag, and the validator refuses to mark a rule "verified" against a source it has no record of having read.

**Note on numbering:** the mechanics version moves to 1.3.10 in lockstep, as it does on every release. No XP value, level threshold, badge criterion or unlock rule changed, and nothing is re-scored.

## v1.3.9 — 2026-08-13

**Codex CLI users: if you installed before v1.3.6, check your own skills.** Versions up to and including 1.3.5 installed 27 skills into your shared `~/.codex/skills/` folder and **replaced anything already sitting under the same name** — so a skill you wrote yourself called `status`, `log`, `report`, `browse`, `doctor` or `patch` may have been overwritten without warning. **Nothing in your Notion workspace was affected**, and **Antigravity installs were never affected**. The installer was fixed in v1.3.6 and now refuses to overwrite anything it did not install, telling you the exact paths instead.

This notice is late, and the reason is worth stating: the channel that delivers it compares a version number, and four consecutive releases had not moved that number — so the warning had nowhere to land. That was fixed in v1.3.8 by making the plugin and mechanics versions one number. This release is the first that can carry the advisory.

**Also in this release:** the plugin's own description no longer lists every command or pins a version highlight. It had drifted — it still advertised "v1.3" features while shipping 1.3.8 — and the same string is generated into the Antigravity manifest, so it drifted in two places at once. It now describes what The System is and what it will not do, and the catalogue lives where the catalogue lives.

**Note on numbering:** the mechanics version moves to 1.3.9, in lockstep, as it now does on every release. No XP value, level threshold, badge criterion or rule surface changed.

## v1.3.8 — 2026-08-13

**If you ask how the Forge works, you get a straight answer — and now every page in The System says so.** Since 31 July the `/forge` command has answered plainly when you ask about the Forge Roulette's odds and payout; ruling C redesigned that mechanic so it carries no hidden value at all. But the shared rules reference still carried a blanket "never reveal odds" line, contradicting the command sitting next to it in the same install. The rule now names the exception.

**The System still won't volunteer anything about a roll you didn't win.** That part is unchanged — for the Forge and everywhere else. What changed is that a direct question gets a direct answer, which is what the shipped command already did.

**Also corrected:** the XP table row for a development action named an internal alias rather than your **Competency Matrix**, which is what the database is actually called in your workspace. The amount is unchanged at 30.

**One version number from here on.** The plugin version and the Patch Feed's mechanics version used to be allowed to differ on a delivery-only release. That permission caused the failure it was meant to describe: releases 1.3.2 through 1.3.7 could not move the feed head, so **nothing in them reached anyone**. The two series are now reconverged at **1.3.8** and track each other exactly — every release moves the head your agent checks against, and a build check fails if they ever drift apart again.

No XP value, level threshold or unlock criterion changed; nothing is re-scored and there is nothing to do.

## v1.3.7 — 2026-08-13

**Nothing here changes how you play.** No command, rule, XP value, threshold or badge criterion moved, and there is nothing to do on your side.

This release carries build and release workflow enhancements only — internal tooling the project uses on itself. It ships as a version bump because the published package changed, and a change to the package that nobody receives is not a change.

**Note on numbering:** the **mechanics version stays 1.3.1**. This is a tooling and delivery release.

## v1.3.6 — 2026-08-13

**Codex CLI users: check your own skills — earlier versions may have overwritten one.** Up to and including v1.3.5, `npx @ars-infinita-notion/system-skills install-codex` installed 27 skills into your shared `~/.codex/skills/` folder and **replaced anything already sitting under the same name**. The names we use are ordinary words — `status`, `log`, `report`, `browse`, `doctor`, `patch`, `quest`, `forge` and 19 more — so a skill you wrote yourself under one of those names could have been deleted, with no warning, no prompt, no backup, and a success message. If you installed before today and had your own Codex skills, that is the set worth checking.

**Nothing in your Notion workspace was ever affected**, and **Antigravity installs were never affected** — that path writes only to its own namespaced plugin directory.

**What the installer does now**
- It **refuses to remove any directory it did not install.** Every destination is classified before a single byte is written, and if any of them turns out to be yours, the whole install stops and prints the exact paths. A partial install would leave 26 System commands beside one of your own skills wearing a System name; a clean refusal is the better answer.
- `--force` is the escape hatch, and it **moves aside rather than deletes** — your directory is renamed into `~/.codex/.ars-infinita-backup/<timestamp>/`, outside the folder Codex scans, and the path is printed for you. It is yours to keep, restore or remove.
- The install is now **recorded** in `~/.codex/.ars-infinita-install.json`, including a content hash per skill. That is what tells the installer which directories are its own, and it is what a future uninstall will need to remove only what you never edited.
- The summary line now distinguishes **"updated our own previous install"** from **"moved aside your own skill"**. The old wording said `replaced` for both, which read the same whether we had updated a System command or destroyed something you wrote.

**Also fixed — an install check that always looked like failure.** `install-agy` told you to verify with `agy plugin list`, which reports **"No imported plugins"** on a completely correct install: that command lists only plugins registered by `agy plugin import`, and plugins auto-discovered from a standard configuration root never appear there. It now suggests `agy -p "list your skills"` and says plainly that the registry listing is expected to be empty.

**Note on numbering:** no XP value, level threshold, badge criterion or rule surface changed, so the **mechanics version stays 1.3.1**. This is a bug-fix release.

## v1.3.5 — 2026-08-12

**Petitions now look the same however you file them.** `/petition` applies a `petition` label when it files for you, and the new web form applies the same one — so a petition sent from your agent and one typed into GitHub by hand land identically. Keep starting your title with your category in brackets (`[Bug] …`, `[Question] …`); that convention is unchanged, and the form now asks for it too, since a web form cannot fill it in for you.

If your session has no working GitHub CLI, `/petition` hands you a link. That link now opens the structured form instead of an empty issue, so you get the category, version and handle fields — and the reminder that a GitHub issue is public — rather than a blank box.

**Fixed — documentation that had gone false**
- The plugin's version-map table still described the npm package as build tooling "unrelated to the game". It has shipped the actual skills since v1.3.2, and its version tracks this one exactly.
- The npm package's own README said it was "not published" and that publishing was deliberately unwired. It has been published since v1.3.2, from CI, with no stored token.
- The main README contradicted itself on the same point, and pinned a stale version in an example.

**Note on numbering:** no XP value, level threshold, badge criterion or rule surface changed, so the **mechanics version stays 1.3.1**. This is a delivery + documentation release.

## v1.3.4 — 2026-08-12

**Codex and Antigravity users: the install page now tells you what you need before you start.** The two prerequisites — a **paid AI agent subscription**, and **confirming your agent can run routines** — were stated in the main README and in the v1.3.2 notes, but not on the npm install path you actually read. They are now in `packages/system-skills/README.md` and in `npx @ars-infinita-notion/system-skills --help`, ahead of the install commands. Nothing about the install itself changed.

The prerequisites are deliberately **agent-agnostic**. Whichever CLI you use, expect to need a tier that permits sustained daily agent work, and check the routines capability separately — **a paid plan does not guarantee it**, and it is what delivers your morning briefing without you asking. If your agent can't run routines, The System still works; you say *"run my daily briefing"* each weekday instead. **Notion's free plan remains all you need.**

**Claude Code players: nothing here changes how you play.**

**Fixed**
- **The delivery gate was watching one channel of two.** `tools/delivery_gate.mjs` compared only the plugin directory against the last version bump, so anything under `packages/system-skills/` — the npm channel, including its install instructions — could change with every check green and reach nobody. That is the same defect the gate was built to catch, one directory across. It now watches both channels, and its self-test covers the new scope in both directions: an npm-channel change must fail it, a test-only change must not.
- Delivered with this release: the npm `repository` field added on 2026-08-11, which landed on main after v1.3.3 was cut and had been sitting unpublished. The widened gate is what surfaced it.

**Note on numbering:** no XP value, level threshold, badge criterion or rule surface changed, so the **mechanics version stays 1.3.1**. This is a delivery + documentation release.

## v1.3.3 — 2026-08-11

**Codex and Antigravity users: the package name changed.** It is now `@ars-infinita-notion/system-skills`, matching this repository and the Claude Code marketplace. The name in the v1.3.2 notes below — `@ars-infinita/system-skills` — **was never published under that name and never will be**; that scope did not exist on npm, which is how it was caught. If you copied that command and it failed, this is why. The working command:

```
npx @ars-infinita-notion/system-skills install-codex   # or install-agy
```

Nothing about the install changed beyond the name, and nothing you already have is affected — a package that was never published cannot be on your machine.

**Claude Code players: nothing here changes how you play.** This release carries a corrected package name in the plugin's own version-map table. No command, rule, XP value or threshold moved. It ships as a version bump because a documentation fix nobody receives is not a fix — the same reasoning behind v1.3.2's delivery gate.

**Note on numbering:** no XP value, level threshold, badge criterion or rule surface changed, so the **mechanics version stays 1.3.1**. This is a delivery + documentation release. Licensing is unchanged and always has been **MIT** — repository, plugin manifest and npm package have agreed from the start; nothing was relicensed here.

## v1.3.2 — 2026-08-11

**Read this first: The System needs a paid AI agent subscription, and you should check that your agent can run routines.** Both are now stated up front instead of being implied. Notion's **free plan remains all you need** — nothing here requires you to pay Notion, and anything that turns out to is a bug worth reporting. The routines check is the part worth doing deliberately: a paid plan does **not** guarantee your agent can run scheduled tasks, and that capability is what delivers your morning briefing without you asking. If yours can't, The System still works — you just say *"run my daily briefing"* each weekday morning instead of it arriving on its own.

**Changed**
- **`/awaken` is now honest about routines it cannot reliably create.** On some surfaces a routine *created by an agent* gets weaker permissions than the same routine created by you: it runs under a classifier that can pause any tool call mid-run, so a briefing stalls part-written rather than delivering. No prompt fixes that — the permission model follows who created it. Where it applies, `/awaken` now walks you through creating the routine yourself and gives you an acceptance test to confirm it. **A routine that exists but stalls is worse than no routine**, because you believe you're covered and find out by hearing nothing.

**Codex and Antigravity users: no more cloning the repo**
- The skills now install straight from npm — `npx @ars-infinita-notion/system-skills install-codex` (or `install-agy`). The package ships them **prebuilt**, so that one command is the whole install. Both accept `--dry-run` and print every path before writing. Previously you had to clone the whole repo and run a build; the published package contained the installers but none of the skills they install, so it would not have worked even if you had found it.
- Its version now tracks this one exactly, so `@ars-infinita-notion/system-skills@1.3.2` is the v1.3.2 skills, and a build check fails if the two ever disagree.
- **Claude Code is unchanged** — keep installing the native plugin from the marketplace. There is deliberately no npm path for Claude, so there is only ever one way to have it installed.

**Delivery note — why this release exists at all**
- Six player-facing files changed on 2026-08-05→08-10 and **never reached anybody**, because the version never moved and an unchanged version offers no update. This release delivers them: the `/main/` Patch-Feed cache caveat in the boot card, `/doctor` and `/vitals`, plus the `/awaken` migration-view check, purpose-matched briefing detection and entity alias table.
- A new gate, `tools/delivery_gate.mjs`, now fails while shipped code sits undelivered. The previous checks compared release surfaces to each other at a point in time, so they passed whenever those surfaces agreed — including when they agreed on a stale number.

**Note on numbering:** no XP value, level threshold, badge criterion or rule surface changed, so the **mechanics version stays 1.3.1** until the Patch Feed publishes otherwise. This is a plugin delivery + documentation release.

## v1.3.1 — 2026-08-05

The build the Patch Feed announced on 2026-08-01 as "the build landed". **If your plugin still reports 1.3.0, run `/plugin update` — the 1.3.1 manifests were never published, so the update prompt never fired.** That is fixed here, and it is the reason this entry exists.

**Now actually in your installed plugin** (adopted as rule in v1.3.0)
- Stage-weighted follow-up. Quests nobody has answered no longer raise overdue flags or streak consequences.
- The theme question at setup. `/awaken` asks, and won't proceed until you answer.

**Changed**
- **`/petition` now files a GitHub Issue** on the public plugin repo instead of submitting a Notion form. It works on any session with a shell — no browser needed — and if the `gh` tool isn't available it hands you the link and the composed text to post yourself. **Read this bit:** a GitHub issue is public. Your agent will say so before filing, will show you the exact text first, and keeps job-search specifics out unless you ask for them. Handle registration and party requests go the same route.
- **Your due follow-ups are no longer copied into 📅 System Calendar.** `Next Action` / `Next Action Due` live on your Quest Board and only there — `/awaken` now adds a **📆 Next Actions** calendar view to the board itself, so you still see them on a calendar, but you're looking at the real row instead of a copy. Previously, editing a due date on the board left a stale duplicate sitting in the Calendar with the old date. If you have leftover `Follow-up Due` rows from before, they're harmless and you can delete them. Your briefings, weekly reviews and reminders still land in System Calendar exactly as before — that part is unchanged.
- **The Patch Feed no longer needs a browser, on any path.** Both the Notion feed and the public `feed.json` mirror are plain reads any agent can do, so `/doctor` and `/vitals` stop reporting feed checks as "needs desktop" — there was never anything for a browser to do there.

**Fixed**
- `/doctor` and `/vitals` no longer describe browser-less sessions as missing checks they can in fact run.
- Stale documentation: the plugin README claimed a skill count and a shared-file sync ritual that hadn't matched reality for several releases.

**Repo housekeeping (no mechanics change — nothing about how the game plays)**
- The universal boot card existed as 27 byte-identical copies, one per command. There is now exactly one, at the plugin root, that every command reads. A rule fixed once is fixed everywhere.
- Plugin version is set in one file. The marketplace listing is generated from it and no longer keeps a second copy that could silently disagree — which is precisely what suppressed the 1.3.1 update prompt.
- New `node test/checks.mjs` gate fails the build on any of these coming back: a second boot card, a drifted generated copy, a duplicated version, a command list out of step with the actual commands.

**Unchanged promises**
- Forward-only: no past XP, streak, or badge is re-scored.
- Your data stays in your Notion workspace.

## v1.3.0 — 2026-07-31

**Changed**
- Follow-up is now stage-weighted. Quests nobody has answered (Saved, Applied) no longer raise overdue flags, debuffs, or streak consequences — they're offered as an option, never as pressure. Once a human has replied (Recruiter Screen onward), the tight cadence stays and those become the priority surface in /grind and your daily briefing.
- Setup now asks which theme you want and will not proceed until you answer. No default, no silent fallback.

**Adopted as rule, shipping in a later build**
- Where Notion can compute a value itself, your agent will read it rather than re-derive it. The formulas land in the template over the next builds.

**Unchanged promises**
- Forward-only: no past XP, streak, or badge is re-scored.
- Your data stays in your Notion workspace.

## v1.2.0 — 2026-07-23

**Added**
- **📅 System Calendar** — a new database in the Player Template. Your daily briefings, weekly reviews, reminders, and due follow-ups now also land here as dated rows, so you can see them in your own Notion calendar view alongside everything else. It's a delivery channel only — your Quest Board and Daily Log remain the source of truth for anything also written here. `/awaken` creates it automatically if your workspace doesn't have it yet (safe to re-run, never duplicates it).
- `/report`, `/grind`, and `/recruit` now mirror a due follow-up into System Calendar when they set or surface one, so reminders show up on your calendar without you doing anything extra.

**Changed**
- **Gatecrasher I** now unlocks after **2 submitted applications** (cumulative), up from 1. This only affects players who haven't unlocked it yet — if you already have it, it stays unlocked; nothing is ever revoked or re-judged retroactively.
- Levels 1–4 are now formally named the **Tutorial Arc** in the Operating Manual and Welcome Protocol wording. Once you're past it, a normal active day tends to earn roughly **40–60 XP** — useful as a rough compass, not a quota.

**Unchanged promises**
- New mechanics never rewrite your history.
- XP is never re-scored.
- Your data lives in your Notion workspace and never leaves it.

## Alpha 2 — Marketplace release — 2026-07-23

The repo link is now the whole install path: no separate download, no side-loaded files. Duplicate the Seed, connect Notion, install the plugin from this repo, and run `/awaken`.

**Added**
- `.claude-plugin/marketplace.json` — this repo is now a Claude Code plugin marketplace (`ars-infinita`), installable with `/plugin marketplace add TechSecWhisperer/ars-infinita-notion` then `/plugin install the-system-player@ars-infinita`.
- `plugins/the-system-player/` — the Player Edition plugin (v1.1.5, 27 commands), published in-repo for the first time.
- A full **Getting Started** walkthrough in the README: prerequisites, Notion Seed duplication, connecting Claude to Notion, installing the plugin, running `/awaken`, and the browser layer — plus a complete command reference table and a Troubleshooting section.
- `docs/PLAYERS-GUIDE.md` — a longer first-session walkthrough (awaken → quest → appraise → forge → engage), the daily loop, and the public rules around XP/levels/streaks.
- `MAINTAINERS.md` — admin-only release-cutting notes (never player-facing content).
- `tools/leak_check.py` + `.github/workflows/leak-gate.yml` — an automated gate that scans every player-facing file for sealed-mechanics leaks (admin agent names, sealed IDs, exact formula values) on every PR and push to `main`.

**Unchanged promises**
- New mechanics never rewrite your history.
- XP is never re-scored.
- Your data lives in your Notion workspace and never leaves it.

**Known pending items**
- The Forge Roulette odds and bonus value were spelled out in the shipped player skill at this release. They were sealed on 2026-07-24 (PR #5) and moved behind the admin layer. This entry deliberately does not restate them — a changelog describing a leak must not reproduce it.
- A passing reference to a sealed internal engine name in the `/intake` skill was reworded on 2026-07-24 to describe the behaviour without the internal name.

See `MAINTAINERS.md` for details on both.
