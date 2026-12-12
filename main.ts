// Entry for the make.fun bounty
// "The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping".
// Emits the excuse as entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "'I didn't drop the connection,' said the Wi-Fi. 'I set it free. If it loved you, it would have buffered back by now.'";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
