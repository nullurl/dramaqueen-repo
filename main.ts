// Drama Queen Houseplant — a neglected houseplant addresses its owner.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Gate: 1-140 characters of UTF-8 text, not only white space.
// Voice: wounded dignity with an open accusation — three years of service
// repaid by being left to die beside a watering can never once picked up.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I spent three years cleaning your air, and you thank me by letting me die beside a watering can you never once picked up.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
// Read back and confirm the file holds exactly the line we meant to submit.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line");
}
// Second check: the byte length must equal the line's UTF-8 byte length,
// so no trailing newline or encoding surprise can slip through.
if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
  throw new Error("entry.txt byte length does not match the line");
}
console.log(`wrote ${LINE.length} characters to ${outPath}`);
