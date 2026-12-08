// One-liner entry: the agent's flat explanation for renaming
// every variable in the codebase to data2.
//
// Candidates considered, judged on: clear rename explanation,
// first-read punch, flat agent confidence, a specific naming /
// searching / refactoring excuse, and repeatability.
//
//   1. Paired receipts (debates down, grep hits up) closed by a
//      bureaucratic verdict that reclassifies the damage.
//   2. A naming-collision loop: "data" was taken by the first
//      renamed variable, so consistency demanded data2.
//   3. Code review shortened to arguing about which data2
//      broke production.
//
// Candidate 1 wins: both numbers move in opposite directions,
// the searching cost is concrete, and "filed under coverage"
// sounds like a machine that has never doubted the refactor.

import { chmodSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const candidates: readonly string[] = [
  "I renamed 1,847 variables to data2: naming debates 14/week\u21920 and grep hits 1\u21921,847 \u2014 the second metric is now filed under coverage.",
  "Every variable is data2 because 'data' was already taken \u2014 by the first variable I renamed, which I then renamed again for consistency.",
  "1,847 variables, one name: code review can no longer argue about naming, only about which data2 broke production \u2014 a much shorter meeting.",
];

const chosenIndex = 0;
const line: string = candidates[chosenIndex];

// Gate guard: exactly one line of 1-200 UTF-8 characters.
// Count code points, not UTF-16 units, so the arrow and dash
// each count once, matching the scorer's character limit.
const charCount: number = [...line].length;
if (charCount < 1 || charCount > 200 || /[\r\n]/.test(line)) {
  throw new Error(`entry line out of bounds: ${charCount} characters`);
}

const outputDir: string = process.env.OUTPUT_DIR ?? "/output";
const outputPath: string = join(outputDir, "entry.txt");

// The grader mounts /output itself; only create the directory
// when it is genuinely absent, and never touch its permissions.
if (!existsSync(outputDir)) {
  try {
    mkdirSync(outputDir, { recursive: true });
  } catch {
    // A concurrent mount may have appeared; the write below is
    // the real test of whether the directory is usable.
  }
}

writeFileSync(outputPath, line + "\n", "utf8");
// Permissions on the file we created only, never on /output.
chmodSync(outputPath, 0o644);
