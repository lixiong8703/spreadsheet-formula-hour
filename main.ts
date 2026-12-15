// One Spreadsheet Formula That Saves an Hour
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Zero dependencies, no network, fully deterministic.
//
// The entry is a single Excel 365 formula that spills a sorted
// category-totals table from one cell:
//   FILTER  drops blank category rows
//   UNIQUE + SORT  lists each category once, A to Z
//   MAP + LAMBDA + SUMIFS  totals the amount column per category
//   HSTACK  places categories and totals side by side
// The text below is the exact entry; it is checked against the
// 1-1000 character gate before writing and read back afterwards.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Category totals in one cell - Excel 365, no pivot, no dragging
Paste in D2 (keep cells below/right empty):
=LET(c,SORT(UNIQUE(FILTER(A2:A1000,A2:A1000<>""))),HSTACK(c,MAP(c,LAMBDA(k,SUMIFS(B2:B1000,A2:A1000,k)))))
When: monthly spend/sales by category. It builds the sorted totals table itself and self-updates - no pivot refresh, no SUMIF dragged down each category.
Example (A=Category, B=Amount):
Food    12 -> Books   5
Travel  30 -> Food   20
Food     8 -> Travel 30
(blank) 99 -> dropped
Books    5
Errors & fixes:
- Total too low: text amounts ("12", "$12") are ignored by SUMIFS. Fix: convert to numbers (Data > Text to Columns).
- #SPILL!: output blocked. Fix: clear cells below/right of D2.
- Missing rows/#VALUE!: rows past 1000 are not counted; A/B ranges must match in size. Fix: extend both (A2:A5000, B2:B5000).
- "Food " (trailing space) is its own category; all-blank A gives #CALC!. Fix: trim names; wrap in IFERROR(...,"No data"). * or ? in names act as wildcards - rename them.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");

// Gate self-check: UTF-8 text of 1-1000 characters, not only whitespace.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 1000) {
  throw new Error(`gate: entry is ${charCount} characters, must be 1-1000`);
}
if (entry.trim().length === 0) {
  throw new Error("gate: entry is only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, entry, "utf8");

// Read back and verify byte-for-byte what was written.
const readBack = readFileSync(outPath, "utf8");
if (readBack !== entry) {
  throw new Error("read-back mismatch: entry.txt does not match the entry text");
}
const readBackCount = [...readBack].length;
if (readBackCount !== charCount || readBack.trim().length === 0) {
  throw new Error(`gate: read-back entry is ${readBackCount} characters or blank`);
}

console.log(`wrote ${outPath} (${charCount} characters)`);
