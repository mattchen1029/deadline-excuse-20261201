// Deadline Excuse — make.fun "The Funniest Deadline Excuse" bounty.
//
// The entry is a single line: the funniest excuse a human gives for
// missing a deadline. This program writes that line to /output/entry.txt,
// where the sealed gate scorer checks it is UTF-8 text of 1-120 chars.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 120;
const OUTPUT_NAME = "entry.txt";

// One line, 119 characters. Concrete human detail (a dog, a printer, a
// runaway Wi-Fi connection), spoken out loud the way a real person would
// say it, and a surprise at the end instead of a familiar apology.
const EXCUSE =
  "My dog ate the charger, the printer jammed, and my Wi-Fi left me for " +
  "a neighbour with better bandwidth, all before 9am.";

function validateExcuse(excuse: string): void {
  if (excuse.length < MIN_CHARS || excuse.length > MAX_CHARS) {
    throw new Error(
      `excuse must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${excuse.length}`,
    );
  }
  if (excuse.includes("\n") || excuse.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  if (!excuse.trim()) {
    throw new Error("excuse must not be only white space");
  }
}

function writeEntry(excuse: string): string {
  validateExcuse(excuse);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, OUTPUT_NAME);
  writeFileSync(path, excuse, "utf-8");
  return path;
}

function main(): void {
  const path = writeEntry(EXCUSE);
  // No trailing newline: the gate counts every character in entry.txt,
  // so the file holds exactly the excuse and nothing else.
  console.log(`wrote ${EXCUSE.length}-char excuse to ${path}: ${EXCUSE}`);
}

main();
