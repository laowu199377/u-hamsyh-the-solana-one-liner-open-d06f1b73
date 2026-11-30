// The Solana One-Liner Open — entry program.
// Writes one line of copy pitching Solana to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch. Solana's concrete edge for a first-timer is plain: a payment
// settles in under a second, and the fee is less than a penny. The line
// says it with a picture anyone can feel — the money is there before the
// phone is back in your pocket — and the cost lands as the payoff.
const LINE =
  "On Solana, a payment lands before you can put your phone down — and costs less than a penny to send.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The gate: entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Count code points, not UTF-16 units.
const length = [...LINE].length;
if (length < 1 || length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry is ${length} characters, outside the 1-200 gate`);
}

// A one-liner must be exactly one line: no newline or carriage-return
// characters and no leading or trailing padding, which would only waste
// the word budget.
if (LINE.includes("\n") || LINE.includes("\r") || LINE !== LINE.trim()) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
