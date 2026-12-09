// The Funniest Lazy One-Liner — make.fun entry writer.
// Node 22, standard library only. The program writes the one-line entry to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), byte-exact,
// with no trailing newline. The couch wins; standing up was never an option.
// Laziness, perfected: even the program refuses to do more than one line.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I tried to break up with my couch, but it whispered 'stay' — and arguing back would have meant standing up, so here we are, still together.";

// Small helper so every gate failure reads the same way.
function fail(message: string): never {
  throw new Error(message);
}

// Gate 1 — length: the kit allows 1 to 200 characters (code points, so the
// em dash counts as one, exactly like the sealed scorer counts it).
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  fail(`entry is ${chars} characters, outside the allowed 1-200 range`);
}

// Gate 2 — the line must carry real text, not only whitespace.
if (ENTRY.trim().length === 0) {
  fail("entry is blank: it must contain real text");
}

// Gate 3 — one line only, no newline or carriage return anywhere.
if (/[\r\n]/.test(ENTRY)) {
  fail("entry must be a single line with no newline characters");
}

// Gate 4 — clean UTF-8: encode and compare the byte length.
const bytes = Buffer.from(ENTRY, "utf8");
if (bytes.toString("utf8") !== ENTRY) {
  fail("entry is not clean UTF-8");
}

// Write the entry, then prove the file holds exactly those bytes.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, bytes);
chmodSync(outPath, 0o644);

const back = readFileSync(outPath);
if (!back.equals(bytes)) {
  fail("round-trip check failed: entry.txt bytes differ from the entry");
}

console.log(`wrote ${chars} characters (${bytes.length} bytes) to ${outPath}`);
