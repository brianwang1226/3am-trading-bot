// Funniest 3 AM Trading Bot Status Line — make.fun entry.
// Writes one overnight status ping to /output/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "3:03 AM status: down $412 after 47 trades. I renamed the red chart 'sunset mode.' Sleep.";

function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) throw new Error(`entry must be 1-140 chars, got ${chars}`);
  if (text.trim().length === 0) throw new Error("entry must not be only whitespace");
  if (text.includes("\n")) throw new Error("entry must be a single line");
}
validateEntry(entry);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt ${[...entry].length} chars`);
