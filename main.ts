// Funniest One-Line Review of Your Own Life in 2026
// Gate: /output/entry.txt must be UTF-8 text of 1-200 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Two stars: billed as a redemption arc, my 2026 delivered $480 for 9 gym visits ($53 each), +6kg, and 312 nights doomscrolling in bed — reviewed by me as 'research for the comeback.'";

const chars = [...entry].length;
if (chars < 1 || chars > 200 || entry.trim().length === 0) {
  throw new Error(`entry gate failed: ${chars} chars (need 1-200)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
