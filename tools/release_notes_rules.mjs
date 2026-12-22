// Shape rules for the release notes of the newest feed entry (title and player-facing summary).
//
// Release notes are public. These rules are checked here, in the pull request, so a note that
// would be refused is caught before it merges instead of after.
//
// Exported: checkReleaseNotesShape({ title, summary, version, type }) -> array of reason codes
// (empty = the shape is fine). The checks run in a fixed order so the codes read the same
// everywhere they are shown.

export const MECHANICS_LINE = 'No XP, progression, or player data changes.';
// For a patch that changes when XP is given, but no XP value and no rule.
export const XP_TIMING_LINE = 'XP values and rules are unchanged.';
const BACKTICKED_PATH = /`[^`]*(tools\/|\.mjs)[^`]*`/;
const ISSUE_REF = /#\d+/;

export function countSentences(text) {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/(?<=[.!?])\s+/).filter(Boolean).length;
}

export function checkReleaseNotesShape({ title, summary, version, type } = {}) {
  const t = typeof title === 'string' ? title : '';
  const s = typeof summary === 'string' ? summary : '';
  const reasons = [];

  if (!t.startsWith(`v${version} — `)) reasons.push('title-prefix');
  if (t.length > 70) reasons.push('title-too-long');

  const sentences = countSentences(s);
  if (sentences < 1 || sentences > 4) reasons.push('summary-sentence-count');
  if (s.length > 500) reasons.push('summary-too-long');

  if (typeof type === 'string' && type.toLowerCase() === 'patch' && ![MECHANICS_LINE, XP_TIMING_LINE].some((line) => s.trim().endsWith(line))) {
    reasons.push('patch-mechanics-line-missing');
  }

  const both = [t, s];
  if (both.some((x) => x.includes('!'))) reasons.push('exclamation-mark');
  if (both.some((x) => ISSUE_REF.test(x))) reasons.push('issue-reference');
  if (both.some((x) => BACKTICKED_PATH.test(x))) reasons.push('internal-path');

  return reasons;
}

// The newest entry of a parsed feed.json: the patch whose version equals "head".
export function headEntry(feed) {
  const patches = Array.isArray(feed?.patches) ? feed.patches : [];
  return patches.find((p) => p?.version === feed?.head) || null;
}

export function checkFeedHeadNotes(feed) {
  const entry = headEntry(feed);
  if (!entry) return { state: 'FAIL', version: feed?.head ?? null, reasons: ['head-entry-missing'] };
  const reasons = checkReleaseNotesShape({
    title: entry.title, summary: entry.player_facing_summary, version: entry.version, type: entry.type,
  });
  return reasons.length
    ? { state: 'FAIL', version: entry.version, reasons }
    : { state: 'PASS', version: entry.version, reasons };
}
