import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Placard from 3026: a museum wall card explaining an ordinary 2026
// household object to future archaeologists. The object is the air fryer:
// a countertop box that crisped frozen food with hot wind, used almost
// daily for years and almost never washed. The card keeps the flat,
// official voice of a real curatorial label and lets the absurdity sit
// in the facts themselves, with no wink at the reader.
const PLACARD_LINE =
  "The air fryer, a countertop box that blasted frozen food with hot wind, was used almost daily for six years and washed twice, both times by guests.";

const FALLBACK_OUTPUT_DIR = "output";

// Resolve the output directory, falling back to a local default when the
// harness does not provide one (e.g. a manual local run).
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return fromEnv ? fromEnv : FALLBACK_OUTPUT_DIR;
}

// Build the exact entry bytes: the line, trimmed of any stray whitespace
// and terminated by a single newline. The gate requires 1 to 280
// characters of UTF-8 text, so check the length here and fail loudly
// instead of writing an entry the gate would refuse.
function buildEntryBytes(line: string): string {
  const trimmed = line.trim();
  if (!trimmed) throw new Error("entry line must not be empty");
  if (trimmed.length > 280) {
    throw new Error(`entry line is ${trimmed.length} characters, over the 280 limit`);
  }
  return trimmed + "\n";
}

const outDir = resolveOutputDir();
const content = buildEntryBytes(PLACARD_LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), content, "utf8");
console.log(content.trimEnd());
