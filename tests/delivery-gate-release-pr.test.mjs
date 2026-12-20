// The delivery gate on a release pull request. When the commit that set the version is not on the
// base branch yet, the pull request itself introduces that version, so a fix pushed after the bump
// commit ships in it. On the base branch, or when the bump is already there, the same change is
// undelivered work. Each case runs the real gate against a throwaway git repository.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST = 'plugins/the-system-player/.claude-plugin/plugin.json';
const SKILL = 'plugins/the-system-player/skills/demo/SKILL.md';

function sh(cwd, ...args) {
  return execFileSync('git', [
    '-c', 'user.name=test', '-c', 'user.email=test@example.com', '-c', 'commit.gpgsign=false',
    ...args,
  ], { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}

function write(dir, rel, text) {
  fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
  fs.writeFileSync(path.join(dir, rel), text);
}

function bump(dir, version) {
  write(dir, MANIFEST, JSON.stringify({ name: 'the-system-player', version }));
  write(dir, 'feed.json', JSON.stringify({
    head: version,
    patches: [{
      version,
      title: `v${version} — Demo release`,
      player_facing_summary: 'A small change to one skill.',
      type: 'Minor',
    }],
  }));
  sh(dir, 'add', '-A');
  sh(dir, 'commit', '-q', '-m', `release ${version}`);
}

function edit(dir, text) {
  write(dir, SKILL, text);
  sh(dir, 'add', '-A');
  sh(dir, 'commit', '-q', '-m', 'skill fix');
}

// A bare origin plus a clone holding the files the gate reads. There is no
// packages/system-skills/package.json, so the registry check is skipped and nothing hits the network.
function fixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-gate-'));
  const origin = path.join(root, 'origin.git');
  const work = path.join(root, 'work');
  sh(root, 'init', '-q', '--bare', '-b', 'main', origin);
  sh(root, 'clone', '-q', origin, work);
  sh(work, 'checkout', '-q', '-b', 'main');
  for (const f of ['tools/delivery_gate.mjs', 'tools/release_notes_rules.mjs', 'packages/system-skills/lib/paths.mjs']) {
    write(work, f, fs.readFileSync(path.join(SRC, f), 'utf8'));
  }
  write(work, SKILL, 'one\n');
  bump(work, '1.0.0');
  sh(work, 'push', '-q', 'origin', 'main');
  return work;
}

function runGate(work, env = {}) {
  const clean = { ...process.env };
  delete clean.GITHUB_BASE_REF;
  const res = spawnSync(process.execPath, ['tools/delivery_gate.mjs'], {
    cwd: work, encoding: 'utf8', env: { ...clean, ...env },
  });
  return { code: res.status, out: res.stdout + res.stderr };
}

test('release pull request: a fix after the bump commit passes', () => {
  const work = fixture();
  sh(work, 'checkout', '-q', '-b', 'release/v1.0.1');
  bump(work, '1.0.1');
  edit(work, 'two\n');
  const { code, out } = runGate(work, { GITHUB_BASE_REF: 'main' });
  assert.equal(code, 0, out);
  assert.match(out, /this pull request releases v1\.0\.1; every file it changes ships in it/);
});

test('base branch: the same fix after its own bump fails', () => {
  const work = fixture();
  bump(work, '1.0.1');
  edit(work, 'two\n');
  sh(work, 'push', '-q', 'origin', 'main');
  const { code, out } = runGate(work);
  assert.equal(code, 1, out);
  assert.match(out, /FAIL delivery-freshness-gate/);
  assert.match(out, /SKILL\.md/);
});

test('pull request whose bump is already on the base: a shipped change fails', () => {
  const work = fixture();
  bump(work, '1.0.1');
  sh(work, 'push', '-q', 'origin', 'main');
  sh(work, 'checkout', '-q', '-b', 'topic');
  edit(work, 'two\n');
  const { code, out } = runGate(work, { GITHUB_BASE_REF: 'main' });
  assert.equal(code, 1, out);
  assert.match(out, /FAIL delivery-freshness-gate/);
});
