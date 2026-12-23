// Santa keeps a spare reindeer for the night the famous nose gives out.
// This little program delivers exactly one naming line, nothing more.
// The gate below guards the contest shape before anything hits disk.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The single entry line: a backup whose foghorn antlers announce
// Christmas by sound when Rudolph cannot light the way.
const ENTRY_LINE =
  "Foghorn, Santa's backup reindeer: Rudolph's nose out? You'll hear Christmas coming.";

const NEWLINE = String.fromCharCode(10);
const CARRIAGE_RETURN = String.fromCharCode(13);
const MAX_LENGTH = 160;

// Check the line fits the one-line contest gate: present, short
// enough, carrying real characters, and free of any line break.
function validateEntryLine(line: string): void {
  if (line.length < 1) {
    throw new Error("Entry line is empty; it must name the backup reindeer.");
  }
  if (line.length > MAX_LENGTH) {
    throw new Error("Entry line is over 160 characters; trim it to one breath.");
  }
  if (line.trim().length === 0) {
    throw new Error("Entry line is only whitespace; a name is required.");
  }
  if (line.includes(NEWLINE) || line.includes(CARRIAGE_RETURN)) {
    throw new Error("Entry line contains a line break; keep it to one line.");
  }
}

// Resolve the output folder to an absolute path, create it if
// needed, then write the validated line as UTF-8 plus one newline.
function main(): void {
  validateEntryLine(ENTRY_LINE);
  const resolvedOutputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  mkdirSync(resolvedOutputDir, { recursive: true });
  writeFileSync(join(resolvedOutputDir, "entry.txt"), ENTRY_LINE + NEWLINE, "utf8");
}

main();
