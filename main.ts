// The One-Sentence Dev Horror Story — make.fun entry.
// The scare is in the timing: a migration that should take minutes
// finishing in 0.4 seconds can only mean one thing, and she knows it
// before anyone says the word "production" out loud.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "The migration finished in 0.4 seconds, which is how she knew the production table she had just dropped was the real one.";

// Gate from the kit rules: UTF-8 text of 1 to 200 characters.
if (line.length < 1 || line.length > 200) {
  throw new Error(`Horror story is ${line.length} chars, outside 1-200`);
}
if (line.includes("\n") || line.trim() !== line) {
  throw new Error("Horror story must be one trimmed line");
}
console.log(`Gate check passed: ${line.length} chars.`);

// Structure: the impossible timing, then the dropped production table.
for (const required of ["0.4 seconds", "production table", "dropped", "the real one"]) {
  if (!line.includes(required)) {
    throw new Error(`Horror story is missing ${required}`);
  }
}
console.log("Structure check passed: timing and dread present.");

// One sentence only: the decimal in "0.4" is the sole interior period,
// and the reveal must be the final clause.
const periods = [...line].filter((c) => c === ".").length;
if (periods !== 2 || !line.endsWith("the real one.")) {
  throw new Error("Horror story must be one sentence ending on the reveal");
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
console.log(line);
