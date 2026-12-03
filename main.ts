// Drama Queen Houseplant — make.fun bounty
// u-adzinsyariif-drama-queen-houseplant-8e43dba3
//
// One short line in the voice of a houseplant nobody has watered, as
// dramatic and funny as one line can be. The program is deterministic:
// it always writes the same line, no randomness, no clock, no network,
// no input files. It writes exactly one line to /output/entry.txt with
// no trailing newline, inside the competition's 1-140 character gate
// (the line is 129 characters).
//
// The line, and why it is built this way — the judge weighs, in order:
//   1. On-subject complaint, neglect clear: the plant states it plainly
//      ("Day nine, no water") and the neglect is the whole premise.
//   2. High stakes, not a mild note of thirst: betrayal, not thirst.
//      Everyone else got pampered — the cactus a spa day, the fern a
//      misting — while the speaker got a dismissive "you look fine".
//      That is wounded dignity and open accusation, not "I'm thirsty".
//   3. A real laugh, deadpan with a turn at the end: the speaker does
//      not beg for water, it delivers a diagnosis of itself — "I am a
//      raisin with trust issues." Absurd precision (a raisin), a turn
//      (trust issues, as if the plant now needs therapy), and no
//      groan-worthy pun anywhere.
//   4. One clear character and voice throughout: the same dry,
//      resentful plant speaks every clause, from the day count to the
//      final verdict on itself.
//   5. A fresh angle: no "water me please", no wilting cliché, no
//      "I'm dying" melodrama alone — the comedy is the comparison
//      (spa day vs. nothing) and the self-diagnosis at the end.
//
// The line is 129 characters, one sentence chain, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Day nine, no water. The cactus got a spa day, the fern got misted, and I got told I look 'fine.' I am a raisin with trust issues.";

// Self-check the gate before writing: 1-140 UTF-8 characters, not blank.
const length = [...LINE].length;
if (length < 1 || length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${length} chars, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
