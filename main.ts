// The One-Sentence Debugging Rule — entry for
// make.fun competition u-makoyo-del-the-one-sentence-debugging-rule-b76110ed
//
// Writes ONE debugging rule (a single sentence, <= 200 characters) to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Reproduce it twice before you fix it once, or you will fix the wrong thing twice.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. Refuse to write an entry that would
// fail it instead of submitting a dead line.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-200`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}
// The brief demands exactly ONE sentence: a single sentence-ending mark,
// and it must sit at the very end — no second sentence hiding mid-line.
const terminators = LINE.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !/[.!?]$/.test(LINE)) {
  throw new Error(
    `entry must be exactly one sentence, found ${terminators.length} sentence terminator(s)`,
  );
}
// Clean line: no leading/trailing or double spaces.
if (LINE !== LINE.trim() || LINE.includes("  ")) {
  throw new Error("entry must not have leading/trailing or double spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
