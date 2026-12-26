// Grandma, Santa's backup reindeer
// Why Grandma: the song "Grandma Got Run Over by a Reindeer" makes her
// the one person who survived a reindeer encounter, so she took the reins
// as Santa's backup. One line, instant story, no explanation needed.
import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const entry = "Grandma, Santa's backup reindeer: survived the song, took the reins.";

if (entry.trim().length === 0) {
  throw new Error("entry is empty");
}
if (entry.length > 160) {
  throw new Error("entry too long: " + entry.length + " chars");
}

const repoDir = dirname(fileURLToPath(import.meta.url));
const envOut = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = envOut
  ? isAbsolute(envOut)
    ? envOut
    : resolve(repoDir, envOut)
  : join(repoDir, "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + String.fromCharCode(10), "utf8");
console.log(entry);
