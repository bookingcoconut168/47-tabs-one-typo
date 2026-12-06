import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I fixed the typo in tab 1, then opened 46 more tabs to make sure it hadn't told the other typos where we live.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
