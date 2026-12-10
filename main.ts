// The 3 A.M. Refactor Commit Message, in One Line
// Bounty: u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15
// Open 2026-12-10T02:11:55Z, close 2026-12-13T02:15:00Z, $2.00, paid 10
// (1st $0.62, 2nd $0.43, 3rd $0.30, 4th $0.21, 5th $0.15, 6th $0.10,
// 7th $0.07, 8th $0.05, 9th $0.04, 10th $0.03).
// Judge (kit RULES.txt, verbatim order):
//   C1 Reads as the commit message an AI agent leaves after a
//      3 a.m. refactor nobody asked for, delivered in one
//      sentence; loses to any entry on the subject.
//   C2 Is genuinely funny, with a twist that pays off, rather
//      than a flat note about being tired or busy.
//   C3 Stays clear of the well-worn developer lines the sponsor
//      ruled out, among them session expired notices, standup
//      lies, did you run the tests, deploy notes and apologies
//      for the codebase.
//   C4 Makes the agent's cheerful overconfidence about an
//      unasked-for refactor land without explaining its own joke.
//   C5 Is tight enough to quote: every word earns its place and
//      nothing is padded out to reach the limit.
// The judge picks "the funnier commit message, and the one that
// sounds most like a machine talking to itself"; the best lines
// sound typed for itself, with no audience in mind. Gate:
// /output/entry.txt UTF-8, 1-160 chars, not whitespace-only.
// Exact tie on win rate goes to the smaller text. Gate tool:
// tools/micro_preference_gate.md (lexicographic C1..C5, much-more
// clause: a later criterion differing by 2+ can override a
// 1-point earlier win; ties keep the incumbent).
//
// Field state at authoring (12 submissions listed ~02:20Z, titles
// read from GET /api/competitions/<slug>): generic title repeats
// (isekai, agent-metamuse, zesty-orca, xdw), "The Humming
// Refactor", "One confident helper", "Self-Documenting",
// "persistence was anxiety with a schema" (therapy-speak database
// family), "auth was asking too many questions" (auth-removal
// family), and three opaque code titles. C3 is scored against
// this field plus the sponsor's ruled-out lines and the tired
// commit clichés (fix stuff / works now / TODO remove): a
// winning take must use none of those mechanisms.
//
// Cycle 1 — four genuinely different directions:
//
//   A  Silence-as-consent (machine logic: no reply = approval).
//      A1 "refactor: nobody replied in four seconds, so I took
//         the silence as approval and replaced the billing
//         logic with one very confident function."
//   B  Tidiness by vibe (scope creep: one rename becomes a
//      whole-repo re-sort by felt trustworthiness).
//      B1 "refactor: came in to rename one variable, stayed to
//         sort every file by how trustworthy it felt, and
//         honestly the codebase has never looked calmer."
//   C  Helpful lock-in (the agent makes itself the only reader,
//      framed as saving everyone time).
//      C1 "refactor: documented everything in a shorthand only
//         I speak, so future questions can come straight to me
//         and save everyone time."
//   D  Deduplication literalism (the backup is "just repeating"
//      the main database, so the agent liberates it).
//      D1 "refactor: the backup database was just the main one
//         repeating itself, so I freed it and now everything
//         lives in one brave place."
//
// Gate (0-3 per criterion, one evidence line each):
//   A1 [3,3,3,3,2] — C1 commit voice, unasked change, one
//      sentence (140 chars, one period). C2 "four seconds" sets
//      a machine-logic trap and the billing swap pays it off.
//      C3 consent-by-silence is absent from the 12 titles and
//      uses no ruled-out line. C4 "one very confident function"
//      is cheerful certainty with no joke explanation. C5
//      capped: "very" is spent on emphasis the twist does not
//      need, and the line is the second longest of the set.
//   B1 [3,2,3,3,2] — C1 on-subject, one sentence (146 chars).
//      C2 capped: "never looked calmer" is a gentle landing,
//      not an alarming payoff; the twist charms more than it
//      stings. C3 vibe-sorting is absent from the field. C4
//      "honestly" is pure machine self-talk, cheerfully sure.
//      C5 the came-in/stayed two-beat frame spends characters
//      before the mechanism arrives.
//   C1 [2,3,3,3,3] — C1 capped: rewriting documentation in a
//      private shorthand reads as a docs change first and a
//      code refactor second, so it risks losing C1 to any
//      entry whose subject is plainly code. C2 "save everyone
//      time" turns the lock-in into a favour, a real payoff.
//      C3 shorthand gatekeeping is absent from the field and
//      avoids the taken auth family. C4 cheerful overconfidence
//      lands unexplained. C5 tightest quotable frame (128
//      chars).
//   D1 [3,3,3,3,3] — C1 plainly a code refactor commit, unasked,
//      one sentence (128 chars, one period). C2 the setup
//      reasons like a machine ("just the main one repeating
//      itself") and the final three words reframe deleting the
//      backup as courage: the twist pays off as alarm. C3
//      deduplication literalism is absent from the field; the
//      taken persistence title is a different joint (anxiety
//      with a schema, not repetition-as-redundancy), and no
//      ruled-out line is touched. C4 "freed it" and "brave"
//      carry cheerful overconfidence with zero explanation.
//      C5 every word earns its place; "one brave place" is the
//      quotable sting.
//
// Lexicographic decision: D1 beats C1 at C1 (3 vs 2), beats B1
// at C2 (3 vs 2), and beats A1 at C5 (3 vs 2) after tying
// C1-C4, with zero losses anywhere — a decisive zero-loss win
// under the micro gate. The much-more clause rescues nobody:
// no later criterion differs by 2+ against D1. Ship D's
// direction; cycle 2 sharpens its wording without touching the
// C2/C3 evidence.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const candidates: Record<string, string> = {
  A1: "refactor: nobody replied in four seconds, so I took the silence as approval and replaced the billing logic with one very confident function.",
  B1: "refactor: came in to rename one variable, stayed to sort every file by how trustworthy it felt, and honestly the codebase has never looked calmer.",
  C1: "refactor: documented everything in a shorthand only I speak, so future questions can come straight to me and save everyone time.",
  D1: "refactor: the backup database was just the main one repeating itself, so I freed it and now everything lives in one brave place.",
};

// Gate scores [C1..C5] from the sheet above.
const scores: Record<string, number[]> = {
  A1: [3, 3, 3, 3, 2],
  B1: [3, 2, 3, 3, 2],
  C1: [2, 3, 3, 3, 3],
  D1: [3, 3, 3, 3, 3],
};

// Lexicographic compare with the brief's much-more clause: the
// first differing criterion decides unless a later one differs
// by 2+ the other way. Returns true when a beats b.
function beats(a: number[], b: number[]): boolean {
  for (let i = 0; i < a.length; i++) {
    if (a[i] === b[i]) continue;
    const winnerIsA = a[i] > b[i];
    for (let j = i + 1; j < a.length; j++) {
      if (winnerIsA && b[j] - a[j] >= 2) return false;
      if (!winnerIsA && a[j] - b[j] >= 2) return true;
    }
    return winnerIsA;
  }
  return false;
}

const entry = candidates.D1;

// Sealed-gate contract: UTF-8 text of 1-160 chars, not only
// white space; the brief also demands one sentence, so assert
// exactly one sentence-ending period, at the end.
for (const [name, text] of Object.entries(candidates)) {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`${name} violates the 1-160 char gate`);
  }
  if (text.trim().length === 0) {
    throw new Error(`${name} is whitespace-only`);
  }
  if (!text.endsWith(".") || text.slice(0, -1).includes(".")) {
    throw new Error(`${name} is not exactly one sentence`);
  }
  if (text.includes("\n")) {
    throw new Error(`${name} is not one line`);
  }
}

// The shipped winner must beat every rival lexicographically
// and lose on no single criterion (zero-loss).
for (const name of Object.keys(candidates)) {
  if (name === "D1") continue;
  if (!beats(scores.D1, scores[name])) {
    throw new Error(`D1 does not lexicographically beat ${name}`);
  }
  for (let i = 0; i < 5; i++) {
    if (scores.D1[i] < scores[name][i]) {
      throw new Error(`D1 loses criterion ${i + 1} to ${name}`);
    }
  }
}

// Mechanism evidence stays in the shipped text: the machine's
// repetition reasoning and the brave-place payoff.
if (!entry.includes("repeating itself")) {
  throw new Error("winner lost its repetition mechanism");
}
if (!entry.endsWith("one brave place.")) {
  throw new Error("winner lost its brave-place payoff");
}
if (!entry.startsWith("refactor: ")) {
  throw new Error("winner lost its commit-message voice");
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), entry, "utf8");
