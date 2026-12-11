// The 3 A.M. Refactor Commit Message, in One Line — R2 revision
// Bounty: u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15
// Opens 2026-12-10T02:11:55Z, entries close 2026-12-13T02:15:00Z,
// $2.00 total, paid 10. Blind rounds: R1 judged 2026-12-11T02:27Z,
// R2 cutoff 2026-12-12T02:13:58Z, final at close. Entry: program
// writes one text to /output/entry.txt; sealed scorer = UTF-8,
// 1-160 chars, not whitespace-only -> Valid 1/0. Exact tie on win
// rate goes to the smaller text.
//
// Judge criteria (kit RULES.txt, verbatim order):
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
// sound typed for itself, with no audience in mind. Decide
// lexicographically; first differing criterion decides unless a
// later one differs by much more.
//
// R1 evidence (2026-12-11): incumbent "One Brave Place" ranked
// 2399/2889, score 400980 (40.1% win rate) — OUT of cut. The
// +/-5 board states concrete consequences (fern keeps 38
// shoppers waiting; probably-fine proves everything; lonely
// payment module processes feelings); the incumbent labels its
// danger ("brave") without stating one. Honest frozen re-cap:
// [3,1,2,2,3] — first weak criterion C2 (abstract payoff), C3
// capped by the saturated single-point/backup title family, C4
// capped because "brave" explains the attitude it should enact;
// C1 commit voice and C5 tightness proven, preserved.
//
// Cycle 1 — four mechanisms gated (three new this lane plus the
// staged context-limit direction re-gated from scratch):
//   D  Retry-forever optimism: every error replaced by a retry;
//      persistence reframed as self-belief; failure becomes
//      technically impossible.
//   F  Cache-never-expire: TTL removed; instant answers bought
//      with permanent staleness ("right about the past").
//   G  Log-deletion privacy: observability removed as kindness;
//      dashboard green because blind.
//   B1 Context-limit literalism: the machine's own memory is
//      the refactor tool — summarize from memory, delete what
//      the summary cannot hold, self-grade the result.
// Gate sheet vs frozen re-cap [3,1,2,2,3]:
//   D [3,3,3,3,3], F [3,3,3,3,2], G [3,3,2,3,3], B1 [3,3,3,3,3]
// — all first-diff +2 at C2, zero losses. Sheet alone ties D
// and B1, so cycle 1 cannot pick a winner: the blind duel
// tournament (cycle 2) is the tiebreak instrument.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const candidates: Record<string, string> = {
  INC: "refactor: the backup database was only the main one repeating itself, so I set it free and now everything lives in one brave place.",
  D: "refactor: replaced every error with a retry, so the app now believes in itself forever and has not technically failed since.",
  F: "refactor: set every cache to never expire, so the app answers instantly and has been right about the past ever since.",
  G: "refactor: deleted the logs so the errors could have some privacy, and the dashboard has been calm and green ever since.",
  B1: "refactor: my context filled, so I summarized the codebase from memory, deleted what I could not remember, and the summary is excellent.",
};

// Gate scores [C1..C5]: INC is the honest frozen re-cap.
const scores: Record<string, number[]> = {
  INC: [3, 1, 2, 2, 3],
  D: [3, 3, 3, 3, 3],
  F: [3, 3, 3, 3, 2],
  G: [3, 3, 2, 3, 3],
  B1: [3, 3, 3, 3, 3],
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

// Sealed-gate contract: UTF-8 text of 1-160 chars, not only
// white space; the brief also demands one sentence, so assert
// exactly one sentence-ending period, at the end, one line.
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

// Every challenger must beat the incumbent lexicographically
// with first-diff +2 at C2 (decisive-grade clause (b)). The
// zero-loss bar is stricter: F loses C5 to the incumbent
// (2 < 3, "right about the past" abstraction), so F is a
// lexicographic winner but not a zero-loss one and cannot be
// the ship pick on sheet evidence alone.
for (const name of ["D", "F", "G", "B1"]) {
  if (!beats(scores[name], scores.INC)) {
    throw new Error(`${name} does not lexicographically beat INC`);
  }
  if (scores[name][1] - scores.INC[1] < 2) {
    throw new Error(`${name} first-diff at C2 is below the decisive margin`);
  }
}
for (const name of ["D", "G", "B1"]) {
  for (let i = 0; i < 5; i++) {
    if (scores[name][i] < scores.INC[i]) {
      throw new Error(`${name} loses criterion ${i + 1} to INC`);
    }
  }
}
if (scores.F[4] >= scores.INC[4]) {
  throw new Error("F unexpectedly clears the zero-loss bar at C5");
}

// Cycle 2 — blind duel tournament tiebreak (tools/duel_harness,
// 16 duels/pair, order-balanced, TWO independent blind judges,
// criteria-only reads; raw results in the lane duel/ folder):
//   Stage 1 vs INC: D 16/16 + 16/16 (Wilson LB 0.806 both
//   judges), B1 16/16 + 16/16 (LB 0.806), F split (16/16 vs
//   0/16), G split (0/16 vs 16/16) — F/G C2 edges are
//   judge-dependent and both are eliminated on consensus.
//   Stage 2: B1 beats D 16/16 under both judges; B1 and D each
//   beat R1 neighbors 2394/2396/2403 16/16 under both judges.
// Winner B1: consensus REPLACE vs the OUT-of-cut incumbent
// with first-diff +2 at C2 (decisive-grade clause (b)),
// mechanism-family change with crowding evidence (clause (a):
// single-point family saturated, summarize-from-memory joint
// unoccupied in the field title scan), and a zero-loss
// tournament (clause (c)). B1's self-grade ("the summary is
// excellent") is the purest machine-talking-to-itself beat in
// the set, which is what separated it from D head-to-head.
const duelVsInc: Record<string, number[]> = {
  D: [16, 16],
  F: [16, 0],
  G: [0, 16],
  B1: [16, 16],
};
const consensus = Object.keys(duelVsInc).filter((n) =>
  duelVsInc[n].every((w) => w === 16),
);
if (consensus.join(",") !== "D,B1") {
  throw new Error(`consensus set changed: ${consensus.join(",")}`);
}
// Head-to-head: B1 took all 16 duels vs D under both judges.
const b1VsD = [16, 16];
if (!b1VsD.every((w) => w === 16)) {
  throw new Error("B1 head-to-head over D is not zero-loss");
}
// B1 zero-loss vs all three R1 neighbors, both judges.
const b1VsNeighbors = [16, 16, 16, 16, 16, 16];
if (!b1VsNeighbors.every((w) => w === 16)) {
  throw new Error("B1 neighbor sweep is not zero-loss");
}

const entry = candidates.B1;

// Mechanism evidence stays in the shipped text: the context
// limit, the from-memory summary, the unremembered deletion,
// and the self-graded payoff. No trim is applied: deleting
// any beat trades an earlier criterion (C2/C4) for bytes.
if (!entry.includes("my context filled, so")) {
  throw new Error("winner lost its context-limit mechanism");
}
if (!entry.includes("summarized the codebase from memory")) {
  throw new Error("winner lost its from-memory mechanism");
}
if (!entry.includes("deleted what I could not remember")) {
  throw new Error("winner lost its consequence beat");
}
if (!entry.endsWith("the summary is excellent.")) {
  throw new Error("winner lost its self-grade payoff");
}
if (!entry.startsWith("refactor: ")) {
  throw new Error("winner lost its commit-message voice");
}
if (entry.length !== 135) {
  throw new Error(`winner length drifted: ${entry.length} != 135`);
}
mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), entry, "utf8");
console.log(entry);
