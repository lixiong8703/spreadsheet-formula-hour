# One Spreadsheet Formula That Saves an Hour

[![make.fun](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684.svg)](https://make.fun/c/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)
[![rank](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/lixiong8703/spreadsheet-formula-hour/rank.svg)](https://make.fun/c/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)
[![reward](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/lixiong8703/spreadsheet-formula-hour/reward.svg)](https://make.fun/c/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)

Entry for the make.fun bounty
[u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684](https://make.fun/c/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684):
one reusable Excel 365 formula that spills a sorted category-totals table
from a single cell — no pivot table, no dragging a SUMIF down every category.

## The entry

```text
Category totals in one cell - Excel 365, no pivot, no dragging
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
- "Food " (trailing space) is its own category; all-blank A gives #CALC!. Fix: trim names; wrap in IFERROR(...,"No data"). * or ? in names act as wildcards - rename them.
```

## How it works

- `FILTER(A2:A1000,A2:A1000<>"")` drops blank category rows.
- `UNIQUE` + `SORT` list each category once, A to Z; `LET` names that column `c`.
- `MAP(c,LAMBDA(k,SUMIFS(B2:B1000,A2:A1000,k)))` totals the amount column per category.
- `HSTACK` places categories and totals side by side; the table spills from the
  paste cell and self-updates as rows are added (within rows 2–1000).

## Run

Requires Node 22.18+ (runs TypeScript directly). Zero dependencies, no network.

```sh
node main.ts
# writes $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

`main.ts` self-checks the entry against the gate (UTF-8, 1–1000 characters,
not only whitespace), writes it, then reads it back and verifies it matches
exactly. Output is deterministic: every run writes identical bytes.

## License

MIT — see [LICENSE](LICENSE).
