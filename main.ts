// Entry for the make.fun bounty "The Pettiest Line a Program Ever
// Delivered".
//
// The program writes exactly one line to /output/entry.txt: the pettiest
// thing a piece of software has ever done to a person, as one tight
// sentence. The line is a fixed string, so every run of the program
// produces byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "My music app shuffled straight to the one song I've skipped 43 times, then asked if I was enjoying my playlist.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The gate: /output/entry.txt must hold UTF-8 text of 1 to 140
// characters, not only whitespace, and the entry must be a single line
// naming one concrete, petty betrayal by a program.
function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`line must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line with no line breaks");
  }
  if (!line.endsWith(".")) {
    throw new Error("line must end with a period, closing its one sentence");
  }
  // The joke needs its two concrete parts: the specific count of times
  // the song was skipped, and the app's follow-up question that rubs it
  // in. Without either, the line loses the detail that makes the
  // pettiness visible.
  if (!/\d+ times/.test(line)) {
    throw new Error("line must name how many times the song was skipped");
  }
  if (!line.includes("asked if I was enjoying")) {
    throw new Error("line must include the app asking if I was enjoying it");
  }
}

function main(): void {
  validate(LINE);
  // /output is a mount point in the grader: create it if missing, but
  // never remove it — only write the single entry file inside it.
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, LINE, "utf8");
  // Read back what was written: the entry file must hold the line
  // and nothing else, byte for byte.
  const written = readFileSync(OUT_FILE, "utf8");
  if (written !== LINE) {
    throw new Error(
      `entry file mismatch: expected ${JSON.stringify(LINE)}, got ${JSON.stringify(written)}`,
    );
  }
}

main();
