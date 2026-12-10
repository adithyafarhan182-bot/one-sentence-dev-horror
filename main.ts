// One-Sentence Dev Horror Story — make.fun entry.
// Deterministic: writes exactly one sentence to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const story =
  "During the outage we restored the backup and watched it succeed flawlessly, " +
  "table by table, until it finished and production contained exactly zero users.";

// Gate guard: 1–200 characters, one sentence, one final full stop.
if (story.length < 1 || story.length > 200) {
  throw new Error(`story length ${story.length} outside 1-200`);
}
if (!story.endsWith(".") || story.slice(0, -1).includes(".")) {
  throw new Error("story must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), story, "utf8");
