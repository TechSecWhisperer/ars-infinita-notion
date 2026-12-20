#!/usr/bin/env node
// delivery-freshness-gate — did the code we shipped actually reach a player?
//
//   node tools/delivery_gate.mjs [--self-test]
//
// Exit 0 = PASS, 1 = FAIL, 2 = BLOCKED (could not run — never treated as PASS).
//
// WHY THIS EXISTS.
//
// On 2026-08-10 three PRs merged, changing eight files inside the shipped
// player plugin — and no player received any of them. Every release surface
// agreed on 1.3.1 and had done since 2026-08-05, and a client that sees an
// unchanged version offers no update. Agreement between surfaces is therefore
// not the same question as delivery to a player, and this gate asks the
// second one.
//
// A player's client compares their installed version against the published
// one. Equal versions mean no update is offered, so none of those eight files
// reached anybody. The defect was found a day later by a human asking "do
// players actually get this?", which is not a control.
//
// The gap is structural: release-metadata-check compares surfaces to each
// other AT A POINT IN TIME. It has no concept of change, so it passes
// trivially whenever nothing moved — which is exactly the failing state. This
// gate is the only check in the repo that reads git history, and it asks the
// one question the others cannot: has shipped code changed since the version
// that announces it last moved?
//
// Deliberately NOT added to test/checks.mjs: that file documents itself as
// "no network, no CLIs, no dependencies", and this needs git. Keeping its
// contract intact is worth one extra file.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import { checkFeedHeadNotes } from './release_notes_rules.mjs';
import {
  PKG_ROOT,
  REPO_ROOT,
  SOURCE_PLUGIN_DIR,
  SOURCE_PLUGIN_MANIFEST,
} from '../packages/system-skills/lib/paths.mjs';

const PASS = 0;
const FAIL = 1;
const BLOCKED = 2;

// `-c core.quotePath=false` matters for changedSince(): with the default, git
// escapes non-ASCII paths (e.g. "caf\303\251.md"), which then fails the
// startsWith() test in isWatched() and silently drops a shipped file from the
// watch set. Filtering in JS buys testability at the cost of this footgun; the
// flag is the price. All current paths are ASCII, so this is pre-emptive.
function git(args) {
  return execFileSync('git', ['-c', 'core.quotePath=false', ...args], {
    cwd: REPO_ROOT,
    encoding: 'utf8',
  }).trim();
}

const rel = (p) => path.relative(REPO_ROOT, p).split(path.sep).join('/');
const MANIFEST_REL = rel(SOURCE_PLUGIN_MANIFEST);
const PLUGIN_REL = rel(SOURCE_PLUGIN_DIR);
const PKG_REL = rel(PKG_ROOT);

// WHAT COUNTS AS SHIPPED. Two channels reach players, and until 2026-08-12 this
// gate watched only the first:
//
//   plugins/the-system-player/  → the Claude Code marketplace
//   packages/system-skills/     → npm, for the Codex and Antigravity CLIs
//
// Both channels are watched, deliberately. The npm package's README.md and
// cli.mjs ARE the install instructions a codex/agy user reads, so a change to
// either is a change to what a player receives — and, exactly as on
// 2026-08-10, an unchanged version number means an update is never offered.
// Watching one channel would answer the delivery question for half the players.
//
// Two deliberate calls inside the package:
//   - `test/` is NOT watched. It is absent from package.json "files" and
//     cannot change what a player receives, so demanding a release for a
//     test-only edit would be noise, and a gate people route around is worse
//     than no gate.
//   - `builder.mjs` IS watched despite never being published, because it
//     generates the dist/ that ships. Unpublished is not the same as
//     undelivered.
const WATCHED = [PLUGIN_REL, PKG_REL];
const NOT_WATCHED = [`${PKG_REL}/test/`, `${PKG_REL}/.gitignore`];

function isWatched(file) {
  if (NOT_WATCHED.some((prefix) => file.startsWith(prefix))) return false;
  return WATCHED.some((root) => file === root || file.startsWith(`${root}/`));
}

function versionAt(commit) {
  try {
    return JSON.parse(git(['show', `${commit}:${MANIFEST_REL}`])).version || null;
  } catch {
    return null; // manifest absent at that commit — predates the plugin
  }
}

// The commit that INTRODUCED the current version: newest commit touching the
// manifest whose version equals the current one, and whose predecessor's does
// not. Walking manifest-touching commits (rather than diffing the whole log)
// keeps this cheap on a repo of any size.
function findBumpCommit(currentVersion) {
  const commits = git(['log', '--format=%H', '--', MANIFEST_REL]).split('\n').filter(Boolean);
  if (!commits.length) return null;
  let candidate = null;
  for (const commit of commits) {
    if (versionAt(commit) !== currentVersion) break;
    candidate = commit; // keep walking back while the version still matches
  }
  return candidate;
}

// A PR branch cut before a release still carries the OLD version, so the gate
// would report every file that release delivered as "undelivered" — a verdict
// that is true of the branch's tree and false about what merging it does. That
// is the misleading-FAIL that teaches people to ignore a gate, so name it
// instead: the branch is stale, not the repo. Returns null when not applicable
// or undeterminable; callers treat null as "carry on normally". `behind` says whether the
// base has commits this branch lacks.
function baseBranchDrift() {
  const base = process.env.GITHUB_BASE_REF; // set only on pull_request events
  if (!base) return null;
  try {
    git(['fetch', '--quiet', 'origin', base]);
    const baseSha = git(['rev-parse', 'FETCH_HEAD']);
    let behind = false;
    try {
      // Base already contained in HEAD → branch is current.
      execFileSync('git', ['merge-base', '--is-ancestor', baseSha, 'HEAD'], { cwd: REPO_ROOT });
    } catch {
      behind = true;
    }
    return { base, baseSha, baseVersion: versionAt(baseSha), behind };
  } catch {
    return null; // no network or no such ref — fall through to the normal verdict
  }
}

function isAncestor(commit, of) {
  try {
    execFileSync('git', ['merge-base', '--is-ancestor', commit, of], { cwd: REPO_ROOT });
    return true;
  } catch {
    return false;
  }
}

// The npm channel can strand work the same way the marketplace channel did on
// 2026-08-10: a release lands, `npm publish` is forgotten, and codex/agy users
// keep getting the old skills with nothing saying so.
//
// ADVISORY, and that is a deliberate choice rather than an oversight. Failing
// here would deadlock the repo between merge and publish: the release commit
// has to be on main BEFORE it can be published, so a hard failure would block
// every other PR during that window — and a gate that must be bypassed
// routinely is worse than one that reports. The publish itself is gated by
// prepublishOnly; this is the thing that says out loud that it has not happened.
//
// THE REGISTRY IS CACHED, AND A STALE READ IS NOT A MISSING PUBLISH.
// `npm view` and a plain GET of the packument are both served through npm's
// CDN, which keeps serving the previous dist-tags for a window after a publish
// lands. On 2026-09-09 this gate reported "registry has 2.0.2, repo has 2.0.3 —
// run npm publish" against a registry where 2.0.3 had been published seconds
// earlier (published 10:51:12.384Z), and that flat wording was relayed onward
// as "no player has the fix yet". It was false.
//
// So a mismatch is never reported as a missing publish on one cached read.
// Confirm against `?write=true`, which bypasses the CDN and reads the source of
// truth, and distinguish three outcomes the old code collapsed into one:
//   - version document present  -> published; the CDN is merely behind
//   - absent, authoritative     -> genuinely not published
//   - unconfirmable             -> say the state is unknown, and claim nothing
const REGISTRY = 'https://registry.npmjs.org';

async function registryTruth(name, version) {
  // ?write=true is the documented cache-bypassing read. Cache-Control belt and
  // braces for any proxy in front of it.
  //
  // encodeURIComponent, not a hand-rolled replace: `name.replace('/', '%2F')`
  // substitutes only the FIRST match, so it is correct here purely by accident
  // of scoped names carrying exactly one slash, and silently wrong for any name
  // shape that does not. CodeQL flagged it on this PR and was right. The
  // registry serves the fully-encoded form (`%40scope%2Fname`) identically —
  // verified HTTP 200 against both before this was changed.
  const res = await fetch(`${REGISTRY}/${encodeURIComponent(name)}?write=true`, {
    headers: { 'Cache-Control': 'no-cache', accept: 'application/json' },
    signal: AbortSignal.timeout(30_000),
  });
  if (res.status === 404) return { neverPublished: true };
  if (!res.ok) throw new Error(`registry HTTP ${res.status}`);
  const doc = await res.json();
  return {
    latest: doc['dist-tags']?.latest,
    hasVersion: Boolean(doc.versions?.[version]),
    publishedAt: doc.time?.[version],
  };
}

async function npmChannelStatus(version) {
  const pkgPath = path.join(REPO_ROOT, 'packages', 'system-skills', 'package.json');
  if (!fs.existsSync(pkgPath)) return null;
  const name = JSON.parse(fs.readFileSync(pkgPath, 'utf8')).name;

  let truth;
  try {
    truth = await registryTruth(name, version);
  } catch {
    return `  npm: registry unreachable, channel state unknown (not treated as current, and not reported as unpublished)`;
  }

  if (truth.neverPublished) {
    return `  npm: ${name} has never been published — codex/agy users cannot npm install yet`;
  }
  if (truth.hasVersion) {
    // Published. dist-tags may still lag on the CDN; that is npm's propagation,
    // not work left undone, and must not be reported as one.
    const when = truth.publishedAt ? ` (${truth.publishedAt})` : '';
    if (truth.latest === version) {
      return `  npm: ${name}@${version} published${when} — channel current`;
    }
    return `  npm: ${name}@${version} published${when}; dist-tags.latest still reads ${truth.latest} — CDN propagation, no action needed`;
  }
  // PUBLISHING IS AUTOMATED. .github/workflows/npm-publish.yml runs on every
  // push to main and does the publish itself, so an absent version is a
  // workflow that has not finished or has failed — not a step someone forgot.
  //
  // The old wording here said "run `npm publish` from packages/system-skills",
  // and that is worse than merely stale: the workflow authenticates by OIDC
  // trusted publishing and there is deliberately NO NPM_TOKEN anywhere in the
  // repo, so the hand-run it recommends has no credential path. It sent a
  // reader to a dead end on 2026-09-09, twice, while the workflow was mid-run
  // and about to publish the very version being reported as missing.
  //
  // Right after a merge this line is expected. Read the workflow run before
  // treating it as a gap.
  return `  npm: ${version} not on the registry yet (authoritative read; latest is ${truth.latest}) — npm-publish.yml publishes on push to main, so check its run; do NOT publish by hand (OIDC only, no token exists)`;
}

// Diff the whole tree and filter in JS rather than passing a git pathspec, so
// isWatched() is the single definition of "shipped" and the self-test below
// exercises the same function the verdict uses. A pathspec would be a second
// copy of the rule, free to disagree with the one under test.
function changedSince(commit) {
  return git(['diff', '--name-only', `${commit}..HEAD`])
    .split('\n')
    .filter(Boolean)
    .filter(isWatched);
}

// A shallow clone has no history to read, and this gate used to answer that by
// printing `actions/checkout fetch-depth: 0` and exiting BLOCKED. That is CI
// advice, and CI is not the only caller: a scheduled container is cloned by
// whatever runs it, with no workflow file the caller can edit. So the caller
// that runs this gate unattended got a remedy it could not apply — and BLOCKED
// is never PASS, which means outside CI the delivery question stopped being
// asked at all.
//
// Deepen the history instead, and keep the CI line for the case where that
// cannot happen. What the fetch does and does not touch, stated exactly
// because the rest of this file is held to the same standard: it downloads
// missing objects, creates tag refs, and advances remote-tracking refs. It
// moves no local branch, no HEAD, no index and no working tree. It is not a
// no-op on a complete repo — `--unshallow` there is `fatal`, exit 128 — but
// that case is unreachable, guarded by the shallow check on the first line.
//
// Returns { state: 'already' | 'deepened' | 'blocked', detail? }. Callers
// announce a deepen on EVERY exit path, because a gate that silently changed
// the repo it measures is worse than one that blocks.
function deepenIfShallow() {
  if (git(['rev-parse', '--is-shallow-repository']) !== 'true') return { state: 'already' };
  try {
    execFileSync('git', ['fetch', '--unshallow', '--quiet'], {
      cwd: REPO_ROOT,
      encoding: 'utf8',
      timeout: 120_000,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (err) {
    // git's failure is several lines and the useful one is FIRST: taking the
    // last line yields "and the repository exists.", a fragment of the generic
    // access-rights advice, which reads as a non-sequitur. Prefer the first
    // fatal/error line and fall back to the first non-empty one.
    //
    // Redact credentials before printing: git echoes the remote URL, which can
    // carry a token in `https://user:token@host/...` form, and this output goes
    // to stdout and into CI logs.
    const lines = String(err.stderr || err.message || '')
      // The character class must NOT exclude `/`: base64's alphabet includes
      // it, so a `/`-containing secret would stop the match and print the URL
      // verbatim. Over-redacting a path that merely contains `@` is the safe
      // direction to be wrong in.
      .replace(/(\w+:\/\/)[^\s@]*@/g, '$1<redacted>@')
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const detail = lines.find((l) => /^(fatal|error):/.test(l)) || lines[0];
    return { state: 'blocked', detail: detail || 'git fetch --unshallow failed without a message' };
  }
  // Re-read the flag rather than trusting the exit code, and report THAT as the
  // cause when it is. A fetch that succeeds while leaving the shallow boundary
  // in place would let findBumpCommit() measure from the wrong commit and hand
  // back a confident, wrong verdict — the one outcome worse than BLOCKED. This
  // is not hypothetical: with no remote configured, `git fetch --unshallow`
  // exits 0 and changes nothing, so the catch above never fires.
  if (git(['rev-parse', '--is-shallow-repository']) === 'true') {
    return {
      state: 'blocked',
      detail: 'git fetch --unshallow exited 0 but the clone is still shallow (no remote configured?)',
    };
  }
  return { state: 'deepened' };
}

// A gate that cannot fail is not a gate. Before issuing any verdict we prove
// the verdict function still discriminates — Fable's fixture rule, in the
// smallest form that fits one check.
function verdict(changedFiles) {
  return changedFiles.length ? FAIL : PASS;
}

function selfTest({ quiet = false } = {}) {
  const cases = [
    { name: 'clean tree after a bump', input: [], expect: PASS },
    { name: 'shipped file changed since bump', input: [`${PLUGIN_REL}/skills/awaken/SKILL.md`], expect: FAIL },
    { name: 'the 2026-08-10 regression, replayed', input: [
      `${PLUGIN_REL}/references/boot-card.md`,
      `${PLUGIN_REL}/skills/doctor/SKILL.md`,
      `${PLUGIN_REL}/skills/vitals/SKILL.md`,
    ], expect: FAIL },
    // The 2026-08-12 case, replayed: install copy on the npm channel changed
    // while the version stood still. Must FAIL, or the second channel is
    // watched in name only.
    { name: 'npm-channel install copy changed', input: [
      `${PKG_REL}/README.md`,
      `${PKG_REL}/cli.mjs`,
    ], expect: FAIL },
    { name: 'npm-channel builder changed (unpublished, but generates dist/)', input: [`${PKG_REL}/builder.mjs`], expect: FAIL },
    // The other half of the scoping rule. Without these the watch set could
    // widen to the whole repo and every case above would still pass.
    { name: 'test-only change is not a delivery', input: [`${PKG_REL}/test/checks.mjs`], expect: PASS },
    { name: 'unshipped repo file is not a delivery', input: ['docs/PLAYERS-GUIDE.md', 'feed.json'], expect: PASS },
  ];
  let bad = 0;
  for (const c of cases) {
    // Route through isWatched() so the self-test exercises the scoping rule
    // and the verdict together — the same pipeline changedSince() uses.
    const got = verdict(c.input.filter(isWatched));
    const okCase = got === c.expect;
    if (!okCase) bad += 1;
    if (!quiet || !okCase) {
      console.log(`  ${okCase ? 'ok  ' : 'BAD '} ${c.name} — expected ${c.expect}, got ${got}`);
    }
  }
  return bad === 0;
}

async function main() {
  if (process.argv.includes('--self-test')) {
    console.log('delivery-freshness-gate self-test');
    const okAll = selfTest();
    console.log(okAll ? 'PASS self-test' : 'FAIL self-test');
    process.exit(okAll ? PASS : FAIL);
  }

  if (!fs.existsSync(path.join(REPO_ROOT, '.git'))) {
    console.log('BLOCKED delivery-freshness-gate');
    console.log('  no .git — this gate reads history and cannot run from an export');
    process.exit(BLOCKED);
  }
  // Self-test BEFORE touching the network: this file's own principle is that a
  // gate proves it can still fail before its success means anything, and that
  // ordering also keeps a broken gate from fetching.
  if (!selfTest({ quiet: true })) {
    console.log('BLOCKED delivery-freshness-gate');
    console.log('  self-test failed — the gate cannot discriminate, so its verdict means nothing');
    process.exit(BLOCKED);
  }

  // The newest release note must already have the shape a release needs. It is checked here, in the
  // pull request, because a note that is refused after the merge leaves a version with no release.
  const notes = checkFeedHeadNotes(JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'feed.json'), 'utf8')));
  if (notes.state !== 'PASS') {
    console.log('FAIL delivery-freshness-gate');
    console.log(`  the release note for v${notes.version} in feed.json does not meet the release-note rules: ${notes.reasons.join(', ')}`);
    console.log('  Fix the title and player_facing_summary of the newest feed entry (tools/release_notes_rules.mjs lists the rules).');
    process.exit(FAIL);
  }

  const depth = deepenIfShallow();
  // Announced here, ahead of every verdict, so FAIL and BLOCKED say it too.
  if (depth.state === 'deepened') {
    console.log('note: deepened a shallow clone to read history');
  }
  if (depth.state === 'blocked') {
    console.log('BLOCKED delivery-freshness-gate');
    console.log('  shallow clone, and `git fetch --unshallow` did not complete it:');
    console.log(`    ${depth.detail}`);
    console.log('  In CI, clone with actions/checkout fetch-depth: 0 instead.');
    process.exit(BLOCKED);
  }

  const version = JSON.parse(fs.readFileSync(SOURCE_PLUGIN_MANIFEST, 'utf8')).version;
  const bump = findBumpCommit(version);
  if (!bump) {
    console.log('BLOCKED delivery-freshness-gate');
    // The common case by far, and it looks like history corruption if unnamed:
    // you are mid-release, the bump is staged but not committed, so there is no
    // commit to measure from yet. Still BLOCKED, never PASS — delivery of a
    // version that does not exist in history cannot be verified.
    if (versionAt('HEAD') !== version) {
      console.log(`  version ${version} exists only in the working tree — commit the release, then re-run`);
    } else {
      console.log(`  could not locate the commit that set version ${version}`);
    }
    process.exit(BLOCKED);
  }

  const changed = changedSince(bump);
  const when = git(['log', '-1', '--format=%ad', '--date=short', bump]);

  if (verdict(changed) === PASS) {
    console.log('PASS delivery-freshness-gate');
    console.log(`  v${version} cut ${when} (${bump.slice(0, 7)}); no shipped file has changed since`);
    const npmLine = await npmChannelStatus(version);
    if (npmLine) console.log(npmLine);
    process.exit(PASS);
  }

  // Before blaming this branch, check whether it is simply behind a base that
  // already shipped a newer version. Only a DIFFERENT base version means that:
  // if the versions match, the files really are stranded on the base too and
  // the FAIL below is the honest answer.
  const drift = baseBranchDrift();

  // A release pull request: the commit that set this version is not on the base yet, so this
  // pull request is what introduces the version and every file it changes ships in it. A fix
  // pushed after the bump commit during review is therefore delivered, not stranded. If the base
  // could not be fetched, drift is null and the verdict below stands.
  if (drift && !isAncestor(bump, drift.baseSha)) {
    console.log('PASS delivery-freshness-gate');
    console.log(`  this pull request releases v${version}; every file it changes ships in it`);
    const npmLine = await npmChannelStatus(version);
    if (npmLine) console.log(npmLine);
    process.exit(PASS);
  }

  if (drift && drift.behind && drift.baseVersion && drift.baseVersion !== version) {
    console.log('BLOCKED delivery-freshness-gate');
    console.log(`  this branch is behind ${drift.base}, which is on v${drift.baseVersion} while the branch carries v${version}.`);
    console.log(`  the ${changed.length} file(s) below were delivered by that release, so this is a stale branch,`);
    console.log('  not undelivered work. Update the branch from ' + drift.base + ' and re-run.');
    for (const f of changed) console.log(`    ${f}`);
    process.exit(BLOCKED);
  }

  console.log('FAIL delivery-freshness-gate');
  console.log(`  ${changed.length} shipped file(s) changed since v${version} was cut ${when} (${bump.slice(0, 7)}):`);
  for (const f of changed) console.log(`    ${f}`);
  console.log('');
  console.log('  plugin.json still reads ' + version + ', so a player\'s client sees no update');
  console.log('  and receives none of the above. Bump the version and log the release,');
  console.log('  or revert the changes — but they cannot sit on main undelivered.');
  process.exit(FAIL);
}

await main();
