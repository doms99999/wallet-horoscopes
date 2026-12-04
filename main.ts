import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Wallet Horoscopes for Next Week (make.fun program/v1 entry, revision).
// Writes the horoscope line (15 words, 86 chars) to entry.txt in the
// output directory. The output dir comes from MAKEFUN_OUTPUT_DIR with
// /output as the fallback, so the program runs from any working
// directory in the grader sandbox.
const LINE =
  "Thursday: a kind stranger offers free money. The stars confirm: the free money is you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
