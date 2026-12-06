// One Line, One Excuse — writes a single funny excuse to entry.txt.
// Deterministic: the same line, byte for byte, every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "We're delaying the game again because the final boss unionized and is demanding weekends off, and after 400 hours of crunch, HR says he's got a case.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
