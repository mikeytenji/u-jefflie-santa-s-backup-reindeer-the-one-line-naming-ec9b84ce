// Santa's Backup Reindeer: one-line naming entry for make.fun.
// Writes the single naming line to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const LINE = "Foghorn, Santa's backup reindeer: Rudolph's nose out? You'll hear Christmas coming.";

function gate(line: string): void {
  // Gate: exactly one non-empty line within the 160-character limit,
  // checked before anything is written so a bad line never ships.
  if (line.length < 1 || line.length > 160) {
    throw new Error("line must be 1-160 characters");
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be whitespace only");
  }
  if (line.includes(String.fromCharCode(10)) || line.includes(String.fromCharCode(13))) {
    throw new Error("line must be a single line");
  }
}

gate(LINE);

const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outputDir, { recursive: true });
writeFileSync(resolve(outputDir, "entry.txt"), LINE + String.fromCharCode(10), "utf8");
