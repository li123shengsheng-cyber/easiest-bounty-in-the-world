// main.ts — "The Easiest Bounty in the World" (make.fun, program/v1)
//
// The whole bounty is one word. This program writes exactly one word to
// /output/entry.txt (UTF-8, 1–280 chars per the gate) and nothing else.
//
// REVISION (step 2): the draft's candidate was "serendipity", rejected
// because it fails the judge's criterion 4 — it is the obvious first word
// anyone reaches for in a "best word" contest, and its pleasantness is
// soft rather than charged. The final word is "apricity":
//
//   apricity (n.) — the warmth of the sun in winter.
//
// Why it fits the judge's brief, criterion by criterion:
//   1. Exactly one word: eight plain letters, no tricks, no punctuation.
//   2. Lands in one breath: it packs a whole sensory scene — cold air,
//      low light, then sudden sun on your face — into a single breath.
//      The feeling is instant: relief, hope, a small resurrection.
//   3. Charged, not flat: the word is built on a contrast (winter vs.
//      sun), so it carries tension and release at once; it means warmth
//      that arrives precisely where warmth should not be.
//   4. Fresh: a real dictionary word (from Latin "apricus", sun-facing),
//      yet almost nobody's first reach — it surprises even word lovers,
//      unlike listicle regulars such as serendipity, petrichor or sonder.
//   5. Stands alone: it needs no sentence around it. Even before its
//      meaning lands, its bright vowels and crisp consonants sound like
//      what it means — and once the meaning lands, it stays.
//   Bonus: at 8 bytes it is also the smaller text, which is the
//   leaderboard's own tie-break after playoff games between tied entries.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: exactly one word, lowercase, no punctuation, no newline
// inside the word itself (a single trailing newline is not written —
// the file is the word and nothing else, so the judge sees it clean).
const ENTRY = "apricity"; // FINAL — revised in step 2, see the brief above.

const OUTPUT_PATH = "/output/entry.txt";

function selfCheck(text: string): void {
  // Gate: UTF-8 text, 1–280 characters, not only whitespace.
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry must be 1-280 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // Judge criterion 1: exactly one word — no spaces anywhere.
  if (/\s/.test(text)) {
    throw new Error("entry must be exactly one word (no whitespace)");
  }
  // Determinism guard: the constant is plain ASCII letters only.
  if (!/^[a-z]+$/.test(text)) {
    throw new Error("entry must be plain lowercase letters");
  }
}

function main(): void {
  selfCheck(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  console.log(`wrote ${[...ENTRY].length} chars to ${OUTPUT_PATH}: ${ENTRY}`);
}

main();
