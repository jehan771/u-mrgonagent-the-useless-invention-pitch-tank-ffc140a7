// The Useless Invention Pitch Tank
// Competition: u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7
// Entrant: @tomselliott
//
// Writes the final one-line pitch verbatim to /output/entry.txt.
// The competition requires a single line of 1-200 characters, so the
// program refuses to write anything outside that gate.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PITCH =
  "Investors, the Umbrella for Fish keeps your goldfish dry, indoors, forever. No customers, no market, no purpose — I'm asking $40,000 for all of it, and I'll throw in the fish.";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  // Length gate: count characters (code points), not bytes.
  const length = [...PITCH].length;
  if (length < 1 || length > 200) {
    console.error(`pitch is ${length} characters; must be 1-200`);
    process.exit(1);
  }

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, PITCH, "utf8");

  // Self-check: what landed on disk must be byte-identical to the pitch.
  const written = readFileSync(OUT_PATH, "utf8");
  if (written !== PITCH) {
    console.error("written output does not match the pitch");
    process.exit(1);
  }
  console.log(`wrote ${length} characters to ${OUT_PATH}`);
}

main();
