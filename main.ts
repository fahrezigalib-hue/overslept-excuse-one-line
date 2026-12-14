// The Funniest Excuse You Overslept With
// Slug: u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7
// Gate: one line, 1-120 characters, written to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry — my dream ended on a cliffhanger, autoplay started the next episode, and I was still hanging off it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
