# Troubleshooting

**[← README](../README.md)** · **[Player's Guide](PLAYERS-GUIDE.md)** · **[Commands](COMMANDS.md)**

If something is wrong and you do not know what, run **`/doctor`** first. It is a full diagnostic pass that repairs anything local, and it resolves most of what is on this page without you reading further. **`/vitals`** tells you what your current session can and cannot do — useful for anything browser- or connector-shaped.

Both of those arrive with the commands, in step 4 of setup. If you are stuck **before** that, use the sections below.

## During setup

### The Seed link 404s, or asks for access I do not have

The Game Admin shares the Seed page publicly, so you cannot fix this on your end. If you work around it, you will only produce a broken workspace.

**[Open an Issue](https://github.com/TechSecWhisperer/ars-infinita-notion/issues/new)** and say the Seed link is unreachable. That link is the report route. You do not have `/petition` yet at this point in setup, because it arrives with the commands in step 4.

### The plugin failed to install

Update Claude Code to the latest version and try again — plugin marketplace support needs a recent release. If the `/plugin` syntax in the README disagrees with what `/plugin` help prints in your session, **trust your session**. Claude Code's own [plugin docs](https://code.claude.com/docs/en/discover-plugins) are authoritative over this repo.

### The Codex installer stopped without installing anything

Expected, and deliberate. `install-codex` puts 28 skill directories into your shared `$CODEX_HOME/skills/` folder under ordinary names — `status`, `log`, `report`, `browse`, `doctor`, `patch` and so on. Of these, 27 are the commands you can call. The 28th is the hidden `/handover` route. If the installer did not create a directory that already has one of those names, it **stops before writing anything** and prints the clashing paths. It does not silently replace work you wrote yourself.

Re-run with `--force`. That **moves your directories aside** — renamed into `$CODEX_HOME/.ars-infinita-backup/<timestamp>/`, outside the folder Codex scans — and tells you where they went. Nothing is ever deleted.

> **Do not pin below `1.3.6`.** Up to and including `1.3.5`, `install-codex` replaced same-named directories without warning. See [`packages/system-skills/README.md`](../packages/system-skills/README.md).

### `/awaken` cannot see my Notion workspace

Almost always the connector. Go back to setup step 3 and confirm two things. First, make sure that you authorized the Notion connection at all. Second, make sure that you shared the **specific page** you duplicated the Seed into with that connection. Notion scopes access per page or per workspace — authorizing the connector does not automatically grant it everything.

### `/awaken` says it cannot find my template

It means the Seed. The link is in the README, in your setup path's step 2 — you already have it and do not need to ask anyone for it.

### `/awaken` finished but nothing works in my next session

Two causes, both about where the context files landed.

**On the Claude desktop app:** the app has *no access to your files at all* until you connect a folder to the session. The app does not have restricted access: it has none. `/awaken` will build your entire Notion workspace happily and then fail at the last step, because it has nowhere to write. If you saw a message that your current session has no connected folders on this device (*"No folders are connected to this device for the current session"*), that was this. Connect a folder and run `/awaken` again — it is safe to re-run and will not rebuild anything already in Notion.

**Anywhere else:** you ran `/awaken` from an arbitrary folder, so the files landed in an arbitrary folder. Move them to the folder you actually work in, or just re-run `/awaken` from there.

There are **two** of them, and you want both: **`AGENTS.md`** holds the content, and **`CLAUDE.md`** is a one-line import of it. That is not redundancy — Claude Code reads only `CLAUDE.md` and does not read a bare `AGENTS.md`, while Codex and the Antigravity CLI read `AGENTS.md`. Keeping both is what lets you open the same folder in a different agent later and have it pick The System back up. Move one without the other and whichever agent reads the missing name starts cold.

## After setup

### A command says it needs a browser

For company research and job postings that need real rendering, the System drives a headless browser (`agent-browser`) on your machine. `/awaken` offers to set it up. `/browse` is the command that drives it, and other commands hand it the page rather than opening one themselves.

Without one — mobile-only, or a session that cannot run a local browser — the System degrades honestly rather than pretending. It tells you it could not reach the page and offers to work from text you paste. Tracking, appraising, forging and the whole XP loop keep working fully.

`/browse` distinguishes three outcomes, and the difference matters. The first is **no browser here** (run it from your desktop instead). The second is **page unreachable** (a dead link, a login wall, a bot check — pasting the text will work). In the third, the command **reached** the page.

### My workspace got damaged and I want to know what should be there

Run `/awaken` first. It is idempotent and repairs what is missing, which resolves almost every case. Duplicating the Seed again into a clean workspace is usually faster than hand-repair and never loses anything — your old copy stays where it is.

If you still want the underlying shape, the database schemas `/awaken` builds from are at [`plugins/the-system-player/skills/awaken/references/template-schemas.md`](../plugins/the-system-player/skills/awaken/references/template-schemas.md). The project maintains that file for the agent's own use, so it is accurate by construction rather than by someone remembering to update prose.

### `/doctor` says my Mechanics Version is behind

That is the one worth acting on. Pull the update — `/plugin update` in Claude Code, or re-run the installer on another CLI — and your agent applies any patch steps on the next boot. See [Updating](PLAYERS-GUIDE.md#updating) for what the numbers mean.

### Something else

Run `/doctor`, then `/petition`. With an authenticated `gh` CLI, it files the Issue for you after it shows you the exact text. Without one, it hands you that text and the link to post yourself. Or **[open an Issue](https://github.com/TechSecWhisperer/ars-infinita-notion/issues/new)** directly. Issues are **public**: leave confidential job-search details out of them.
