import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Wallet Horoscopes for Next Week (make.fun program/v1 entry).
// Writes the horoscope line (15 words, 92 chars) to entry.txt in the
// output directory. The output dir comes from MAKEFUN_OUTPUT_DIR with
// /output as the fallback, so the program runs from any working
// directory in the grader sandbox. This is the live round-1 entry
// (rank 11 of 2,324); a 2026-12-04 revision tournament produced no
// challenger that beat it in blind judging, so it stays.
const LINE =
  "Tuesday brings an airdrop worth four cents; moving it costs three dollars. Frame it instead.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
