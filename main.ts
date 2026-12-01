import { mkdirSync, writeFileSync } from "node:fs";

// The Useless Invention Pitch Tank — one line, 200 characters or fewer,
// selling a completely useless everyday invention to a sharp-tongued
// investor. The pitch is a fixed string: the program's job is only to
// deliver it byte-for-byte to /output/entry.txt, every run alike.
const PITCH =
  "Investors, the Umbrella for Fish keeps your goldfish dry, indoors, forever. No customers, no market, no purpose \u2014 I'm asking $40,000 for all of it, and I'll throw in the fish.";

// The gate refuses anything outside 1..200 characters, so fail loudly
// instead of writing an entry the judge will never see.
const chars = [...PITCH].length;
if (chars < 1 || chars > 200) {
  console.error(`pitch is ${chars} characters, must be 1..200`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`wrote ${chars} characters to /output/entry.txt`);
