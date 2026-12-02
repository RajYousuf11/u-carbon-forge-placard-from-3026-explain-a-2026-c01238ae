import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Placard from 3026: a museum wall card explaining an ordinary 2026
// household object to future archaeologists. The object is the air fryer:
// a countertop box that crisped frozen food with hot wind, used almost
// daily for years and almost never washed. The card keeps the flat,
// official voice of a real curatorial label and lets the absurdity sit
// in the facts themselves, with no wink at the reader.
const PLACARD_LINE =
  "The air fryer, a countertop box that blasted frozen food with hot wind, was used almost daily for six years and washed twice, both times by guests.";

// Gate limits for a one-liner entry: at least one character and at most
// 280 characters of text, not counting the trailing newline.
const MIN_ENTRY_CHARS = 1;
const MAX_ENTRY_CHARS = 280;

const FALLBACK_OUTPUT_DIR = "output";

// Resolve the output directory, falling back to a local default when the
// harness does not provide one (e.g. a manual local run).
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return fromEnv ? fromEnv : FALLBACK_OUTPUT_DIR;
}

// Build the exact entry bytes: the line, trimmed of any stray whitespace
// and terminated by a single newline. Check the length against the named
// gate limits and fail loudly instead of writing an entry the gate would
// refuse.
function buildEntryBytes(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length < MIN_ENTRY_CHARS) {
    throw new Error("entry line must not be empty");
  }
  if (trimmed.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `entry line is ${trimmed.length} characters, over the ${MAX_ENTRY_CHARS} limit`,
    );
  }
  return trimmed + "\n";
}

// Write the entry and verify it: read the file back and confirm the bytes
// on disk are exactly the bytes we built, so a partial or stale write can
// never pass silently.
function writeEntry(outDir: string, content: string): void {
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, content, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== content) {
    throw new Error("entry.txt on disk does not match the built entry");
  }
}

const outDir = resolveOutputDir();
const content = buildEntryBytes(PLACARD_LINE);
writeEntry(outDir, content);
console.log(content.trimEnd());
