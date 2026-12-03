// Entry for make.fun's "One-Star Earth: An Alien's Verdict" bounty.
// The review itself lives in entry.txt; this program validates it against
// the bounty gate (two sentences, 1-250 characters) and copies it to
// /output/entry.txt, where the judge reads it.
//
// The review (189 chars): a hotel "sea view" that vanishes twice a day —
// the tides check out before the guest does. No generic alien-review
// tropes (no bad weather, no traffic, no "humans are weird", no gravity,
// no mosquitoes, no slow wifi): one specific, vivid, deadpan grievance
// only an alien tourist would file, closing on a verdict.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 250) {
  throw new Error(`entry must be at most 250 characters, got ${line.length}`);
}
// The bounty allows at most two sentences; the judge's fifth criterion
// scores the close on a verdict, so enforce exactly two here.
const sentences = line.split(/(?<=[.!?])\s+/).filter((s) => s.length > 0);
if (sentences.length !== 2) {
  throw new Error(`entry must be exactly two sentences, got ${sentences.length}`);
}
console.log(`Entry validated: ${line.length} chars, ${sentences.length} sentences.`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
console.log(`Wrote ${outDir}/entry.txt (${line.length} chars): ${line}`);
