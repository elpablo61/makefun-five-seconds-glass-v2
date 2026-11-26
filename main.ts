// Five Seconds to Explain the Glass — the house cat's defence, in one sentence.
// This program copies the entry text (entry.txt, written beside this file)
// to $MAKEFUN_OUTPUT_DIR/entry.txt, exactly as the gate expects it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "entry.txt"), "utf8");
if (text.length < 1 || text.length > 200 || text.trim().length === 0) {
  throw new Error(`entry.txt must be 1-200 characters, got ${text.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
