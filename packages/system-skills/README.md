# @ars-infinita-notion/system-skills

Cross-agent build of **The System — Player Edition** skills.

The canonical skills live in `plugins/the-system-player/` as a Claude Code plugin and a portable
Codex plugin. This npm package separately builds standalone skills for:

- **OpenAI Codex CLI** (`codex`) — as user skills in `$CODEX_HOME/skills/<name>/SKILL.md`
- **Antigravity CLI** (`agy`, Gemini-based) — as a plugin in `~/.gemini/config/plugins/the-system-player/`

Claude Code and Codex can use their respective repository marketplace plugin paths. This npm
package is for Antigravity and Codex users who want standalone skills instead of the Codex plugin.

Zero dependencies, Node stdlib only, Node >= 18.

## Before you install

- Use a supported host with Notion MCP access. Account and plan requirements vary by host. Check its current setup documentation.
- The npx installer requires Node.js 18+.
- Scheduled routines are optional. If your host supports them, it can run the morning briefing automatically. Otherwise, run *"run my daily briefing"* yourself.

**Notion's free plan is all you need.** Nothing here requires a paid Notion plan, and anything that turns out to is a bug worth reporting.

## Install

```sh
npx @ars-infinita-notion/system-skills install-codex   # -> $CODEX_HOME/skills
npx @ars-infinita-notion/system-skills install-agy     # -> ~/.gemini/config/plugins
```

The package also ships the read-only boot verifier. Give it the evidence your
agent collected from the player's Notion workspace:

```sh
npx @ars-infinita-notion/system-skills home-check evidence.json
```

It reports `PASS`, `FAIL`, or `UNKNOWN` and exits 0, 1, or 2 respectively.
Unavailable evidence is `UNKNOWN`, never healthy. This checks the player's
live home. It is not a workspace maintenance reconciliation.

**The published package ships `dist/` prebuilt**, so there is no clone and no build step — that is the whole install. Both commands accept `--dry-run`, which prints every path they would touch and writes nothing.

**`install-codex` will not overwrite skills you wrote yourself.** It installs 28 skills into the shared `$CODEX_HOME/skills/` folder under ordinary names (`status`, `log`, `report`, `browse`, `doctor`, `patch`, …). If any of those names is already taken by a directory this installer did not create, it **stops before writing anything** and prints the paths. Re-run with `--force` to proceed: that **moves your directories aside** — renamed into `$CODEX_HOME/.ars-infinita-backup/<timestamp>/`, outside the folder Codex scans — and tells you where they went. Nothing is ever deleted. The installer records the install in `$CODEX_HOME/.ars-infinita-install.json`, which is how a later run knows which directories are its own.

Versions **up to and including 1.3.5 did not do this** — they replaced same-named directories silently. If you installed before v1.3.6, that is worth checking. This never affected Antigravity installs. That path writes only to its own namespaced plugin directory (and, by the same token, replaces any edits you made *inside* it on update).

**The package version tracks the plugin version**, because this package carries a real copy of the skills rather than just the tooling that builds them. `release-metadata-check` fails the build if the package and plugin versions diverge.

**What the three digits mean here**, because npm cannot infer a project's convention and ours is not quite the usual one:

| | Meaning |
| --- | --- |
| **major** | A **release line**, not necessarily a breaking change. Alpha was `1.x`. Beta is `2.x`. It also moves when an existing install has to be re-run to keep working. |
| **minor** | A change to the game's rules — XP values, level thresholds, badge criteria, unlocks, new commands. |
| **patch** | Everything else that reaches you: fixes, copy, delivery. |

So `1.x → 2.0.0` is worth reading the notes for, but it is a phase marker first. Nothing about your installed skills stops working because the major moved.

**This npm package does not install into Claude Code.** Use Claude Code's marketplace route from the [main setup guide](https://github.com/TechSecWhisperer/ars-infinita-notion#plugin-supported-hosts). The npm package is for Antigravity and the optional Codex standalone-skills fallback. Codex users can instead install the repository plugin.

## What the build does

`builder.mjs` reads every `plugins/the-system-player/skills/<name>/SKILL.md` and keeps the
`name`/`description` frontmatter (both target CLIs use the same two fields). It stamps the
shared boot card into each skill (see below). It also regenerates the repo-root
`.claude-plugin/marketplace.json` from `plugin.json`, and rewrites Claude-harness-specific
idioms per target:

| Source (Claude) | codex | agy |
| --- | --- | --- |
| "Claude Code" | "OpenAI Codex CLI" | "Antigravity CLI (agy)" |
| `claude-in-chrome` | "your own logged-in browser" | same |
| `ToolSearch` | "the available tool list" | same |
| "reads as Claude" | "reads as an AI assistant" | same |

`CLAUDE.md` is deliberately **not** in that table. `/awaken` Step 7.5 writes both
context files on every target. `AGENTS.md` carries the content, and `CLAUDE.md`
imports it. Thus, the filename is not a per-harness idiom any more.

`PROTECTED` holds that
line: the sentences describing Claude Code's own file behaviour, plus bare `CLAUDE.md` itself.
Those sentences are true on every target, and a rename would falsify them.
`context-file-check` asserts each of them survives into both built copies. Thus,
dropping a pin fails the build, and the build does not ship a false claim about which
file a CLI reads.

The builder **protects** `Claude Rating (1-5)` and never rewrites it. It is a literal Notion property
name in the Competency Matrix, not a harness reference. The builder fails the build if any
other `Claude`/`Anthropic` token survives.

Output lands in `dist/` (gitignored) plus `dist/manifest.json`, which drives the installers
and the tests. The one tracked file the build writes is `.claude-plugin/marketplace.json`
— generated from `plugin.json` so the plugin's version and description exist in exactly one
place. Rebuild and commit it whenever `plugin.json` changes.

## The build stamps the boot card instead of storing it

The repo tracks **one** authored `boot-card.md`, at `plugins/the-system-player/references/`. Plugin
skills read that exact file (`${CLAUDE_SKILL_DIR}/../../references/boot-card.md`). The
install materialises the whole plugin tree, so a plugin-root path resolves.

The npm installers for Codex and Antigravity place skills as **standalone folders with no shared
parent**. Thus, those installed skills have no plugin root to point at. The Codex repository plugin
does retain the plugin root.

For the standalone npm targets, the build
stamps a per-skill copy into `dist/` and rewrites the reference to the local
`references/boot-card.md`. Those copies are build output — never hand-edit one, and never
commit one. `test/checks.mjs` fails if any stamped copy differs from the single source by a
byte. It also fails if a second authored copy appears anywhere in the plugin tree.

## Installing from a clone (contributors)

Players should use the `npx` commands above. This section is for working on the package itself, where you want your local edits installed rather than the published build.

```sh
npm run install-codex   # build, then copy into $CODEX_HOME/skills (default ~/.codex/skills)
npm run install-agy     # build, validate with `agy plugin validate`, then copy into ~/.gemini/config/plugins
```

Both installers accept `--dry-run` and print every path they touch. Overrides:
`CODEX_HOME` for codex, `AGY_CONFIG_ROOT` for agy.

> **`--dry-run` is read-only about your *install target*, not about this repo.**
> Both `npm run` scripts build first, so `npm run install-codex -- --dry-run`
> still runs `builder.mjs`, which deletes and regenerates `dist/`. The build
> touches nothing outside `dist/`, and Git ignores `dist/`. Thus, the effect stays
> in build output — but it is a mutation, and the flag's name suggests
> otherwise. To dry-run without rebuilding, skip npm and call the installer
> directly: `node install-codex.mjs --dry-run` (requires an existing `dist/`).

After installing, start a fresh session:

- codex: `codex`, then ask for a command by name (e.g. "run /status")
- agy: `agy plugin list` should show `the-system-player`. Skills load on the next session

## Build and test

```sh
npm run build   # node builder.mjs
npm run check   # structural gate plus the player home-check fixtures
npm test        # deterministic package checks
```

`npm run check` validates the public feed's root and nested patch schema,
player-facing text, command catalog output, and generator read/write boundary.
`prepublishOnly` and Structural Gate CI run the same feed and generator checks so
catalog generation cannot preserve unsupported release metadata.

### `test/checks.mjs` — the structural gate

Zero dependencies and no network. It runs anywhere. Eleven named checks:

| Check | Catches |
| --- | --- |
| `shared-reference-build-check` | A second authored boot card appearing anywhere in the plugin tree. A skill that stopped referencing the shared one, or whose reference no longer resolves. Any build-stamped copy drifting from the source. A built `SKILL.md` still carrying the Claude-only plugin-root path. |
| `release-metadata-check` | `marketplace.json` not regenerated, or growing a duplicate `version`/`description`/`author`/`license` that `plugin.json` already owns. `CHANGELOG.md`'s newest entry disagreeing with `plugin.json` (hard fail). `feed.json` disagreeing (**WARN** only — the feed legitimately leads mid-release-train). `feed_version` coming back. |
| `command-catalog-check` | A skill with broken or mismatched frontmatter. `feed.json`'s command list drifting from the actual `skills/` directories. The hidden `/handover` route leaking into the published list. |
| `kernel-reference-check` | A skill writing to a Kernel entity that `/awaken`'s `template-schemas.md` never builds — an instruction that reads correctly and points at nothing. |
| `single-surface-lint` | Duplicate player write paths returning: a Calendar `Follow-up Due` mirror, any Notion Petition form route, or browser-gating language on the `feed.json` mirror. |
| `resume-library-check` | `/armor`'s `RESUME-LIBRARY.md` drifting from `resume-library.json`, which generates it — so "generated" stays a property rather than a claim in a header. Delegates to the generator's own `check` rather than re-implementing the render, which would itself be a second source of truth. |
| `codex-install-guard` | `install-codex` regaining the ability to destroy a directory it did not install — the v1.3.5 data-loss defect. **Behavioural, not structural:** it runs the real installer against a sandboxed `CODEX_HOME`. It lives here rather than in `smoke.mjs` so `prepublishOnly` runs it and no workflow edit can skip it. |
| `rewrite-collision-check` | The per-target rewrite colliding with the words around it and producing text no author wrote. It shipped `the the assistant desktop app` into both builds — the source said `the Claude desktop app` and the rule fired inside it. Reads the built tree, because the defect exists only after the rewrite. |
| `context-file-check` | `/awaken` Step 7.5 dropping back to writing one context file, or duplicating the body into both instead of importing. It checks the full referenced setup contract survives in both built copies: `AGENTS.md` carries the content and `CLAUDE.md` imports it. |
| `agy-skill-context-limit` | Any built Antigravity skill exceeding its 24,000-byte loaded context limit, which would truncate instructions such as `/awaken` setup steps. |
| `checks-doc-check` | This very table drifting from the suite it documents — a check added or renamed without the README following. It has gone stale twice: documented as four when six ran, then as six when nine did. |

## Local verification

Package checks and fixtures validate the install experience. Local test artifacts are
not part of the published package.

## Format notes and assumptions

Verified empirically on this machine, not guessed:

- **codex** ships its own skills at `~/.codex/skills/.system/<name>/SKILL.md` with `name` +
  `description` YAML frontmatter and optional `references/`, `scripts/`, `assets/` subdirs.
  User skills go in the same tree one level up, at `$CODEX_HOME/skills/<name>/`.
  Codex has no `~/.codex/prompts/` directory on this install. Skills are the current mechanism.
- **agy** documents its plugin layout in its own bundled skill
  (`~/.gemini/antigravity-cli/builtin/skills/agy-customizations/docs/plugins.md`):
  `plugins/<name>/plugin.json` (it requires only `name`) with `skills/<name>/SKILL.md` inside.
  agy discovers global customisations under `~/.gemini/config/`. `agy plugin validate <path>`
  confirms the built tree ("27 processed").
- The frontmatter uses only `name` and `description`. That is all the source skills carry.
  It is exactly what both targets read.
- The extra `version`/`description` fields written into the agy `plugin.json` are informational.
  agy only requires `name`.
