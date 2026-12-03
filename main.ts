import { mkdirSync, writeFileSync } from "node:fs";

// Adulthood, reviewed in one sentence: a one-star store review of being grown up.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// No trailing newline: the gate counts every character (1 to 160), so the
// entry is checked here first and the run fails loudly if it ever drifts
// outside the gate instead of silently writing an invalid entry.
const line =
  "One star: adulthood costs a fortune, runs on three hours of sleep, " +
  "and the free trial of being a kid expired without warning.";

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(dir + "/entry.txt", line, "utf8");
}

if (line.length < 1 || line.length > 160 || line.trim().length === 0) {
  throw new Error(`entry is ${line.length} chars; the gate needs 1 to 160`);
}

const targets = [process.env.MAKEFUN_OUTPUT_DIR, "/output"].filter(
  (dir): dir is string => Boolean(dir),
);
for (const dir of targets) {
  try {
    writeEntry(dir);
  } catch (error) {
    console.error(`could not write entry to ${dir}:`, error);
  }
}
