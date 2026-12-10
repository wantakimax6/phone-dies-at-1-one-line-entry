// Phone Dies at 1%: One-Line Joke Contest
//
// One funny line about the moment a phone dies at 1% battery. The joke
// turns on a mistake anyone with a power bank has made: plugging the bank
// into the phone the wrong way round, so all day the phone has quietly
// been charging the power bank instead of the other way round. At 1% the
// owner finally notices — the phone was never dying, it was donating.
//
// This program writes exactly that line to /output/entry.txt (or to
// $MAKEFUN_OUTPUT_DIR/entry.txt when the grader sets it). Node standard
// library only; run it from any working directory:
//
//   node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "At 1%, I realised I'd spent all day charging my power bank with my phone — I wasn't dying, I was donating.";

// The sealed gate accepts UTF-8 text of 1 to 140 characters, not only
// whitespace, on a single line. Validate the same rules here so a bad
// line fails loudly at build time instead of silently at grading time.
function validateLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  // Count Unicode code points, not UTF-16 code units: the gate counts
  // characters, and an emoji or an em dash is one character, not two.
  const length = Array.from(line).length;
  if (length < 1 || length > 140) {
    throw new Error(`entry must be 1 to 140 characters, got ${length}`);
  }
  // A single line means no line breaks anywhere, including the Unicode
  // line and paragraph separators.
  if (/[\n\r\u2028\u2029]/.test(line)) {
    throw new Error("entry must be a single line");
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== "") {
    return fromEnv;
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

validateLine(LINE);

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
