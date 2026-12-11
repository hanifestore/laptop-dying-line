import { mkdirSync, writeFileSync } from "node:fs";

// The dying laptop spends its last 1% not on a plea, but on a verdict:
// the flicker is laughter at a "quick call" now in its third hour.
const line =
  "At 1%, I'm not flickering — I'm laughing at your 'quick call.' We're in hour three.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
