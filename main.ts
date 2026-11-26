import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sign taped to the haunted server room door.
const signText =
  "AUTHORIZED PERSONNEL ONLY. The ghost has root access and takes the night shift alone.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";

function emitSign(): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), signText, { encoding: "utf8" });
}

// Mirrors the competition gate: the entry must be 1..120 characters and
// contain at least one non-whitespace character.
function checkGate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 120) {
    throw new Error(`entry length ${length} is outside the 1..120 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
}

checkGate(signText);
emitSign();
